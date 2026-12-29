import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { checkoutReady } from "@/lib/business-config";
import { getTrustedCountry } from "@/lib/location";
import { products } from "@/lib/products";

type OrderItemInput = { id: string; quantity: number };
type CustomerInput = Record<string, string>;

export async function POST(request: NextRequest) {
  const country = getTrustedCountry(request);
  if (country !== "US") {
    return NextResponse.json(
      { error: country ? "Online orders are currently available only within the United States." : "We could not verify your location, so online orders are unavailable." },
      { status: 403 },
    );
  }

  if (!checkoutReady) {
    return NextResponse.json(
      { error: "Online checkout is not available while owner-confirmed tax, payment, inventory, and fulfillment settings are being completed. No order was created." },
      { status: 503 },
    );
  }

  const url = process.env.SUPABASE_URL;
  const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRole) {
    return NextResponse.json({ error: "Order storage is not configured. No order was created." }, { status: 503 });
  }

  try {
    const body = await request.json() as { items?: OrderItemInput[]; customer?: CustomerInput };
    const items = body.items;
    const customer = body.customer;
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No products selected." }, { status: 400 });
    }
    if (!customer?.name || !customer.email || !customer.phone || !customer.address || !customer.city || !customer.state || !customer.zip) {
      return NextResponse.json({ error: "Please complete all required customer information." }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
    }
    if (!/^[0-9]{5}(?:-[0-9]{4})?$/.test(customer.zip)) {
      return NextResponse.json({ error: "Please provide a valid U.S. ZIP code." }, { status: 400 });
    }
    if (customer.preference !== "Collection" && customer.preference !== "Delivery") {
      return NextResponse.json({ error: "Choose collection or delivery." }, { status: 400 });
    }
    if (customer.date) {
      const date = new Date(`${customer.date}T00:00:00.000Z`);
      const dateIsValid = !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === customer.date;
      if (!dateIsValid || customer.date < new Date().toISOString().slice(0, 10)) {
        return NextResponse.json({ error: "Preferred date must be today or a future date." }, { status: 400 });
      }
    }
    if (customer.terms !== "accepted") {
      return NextResponse.json({ error: "Terms agreement is required." }, { status: 400 });
    }

    let databaseProducts: Array<{ id: string; name: string; category: string; slug: string; price: number | null; stock: number; availability: string }> | null = null;
    if (url && serviceRole) {
      const databaseSupabase = createClient(url, serviceRole, { auth: { persistSession: false } });
      const { data, error } = await databaseSupabase
        .from("products")
        .select("id,name,category,slug,price,stock,availability")
        .in("category", ["Half Beef", "Full Beef"]);
      if (error) throw error;
      databaseProducts = data as Array<{ id: string; name: string; category: string; slug: string; price: number | null; stock: number; availability: string }> | null;
    }

    const validated = items.map((item) => {
      const product = products.find((candidate) => candidate.id === item.id);
      if (!product || product.availability !== "Available") throw new Error(`Product is unavailable: ${item.id}`);
      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > product.stock) {
        throw new Error(`Invalid quantity for ${product.name}`);
      }
      const databaseProduct = databaseProducts?.find((candidate) =>
        candidate.id === item.id ||
        candidate.name.toLowerCase() === product.name.toLowerCase() ||
        candidate.slug === product.slug,
      );
      if (databaseProduct && databaseProduct.availability !== "Available") throw new Error(`Product is unavailable: ${item.id}`);
      if (databaseProduct && (!Number.isInteger(databaseProduct.stock) || item.quantity > databaseProduct.stock)) {
        throw new Error(`Invalid quantity for ${databaseProduct.name}`);
      }
      const unitPrice = databaseProduct?.price ?? product.price;
      if (unitPrice === null || !Number.isFinite(unitPrice) || unitPrice < 0) throw new Error(`Price is not configured for ${product.name}`);
      return { product: databaseProduct ? { ...product, name: databaseProduct.name, price: unitPrice } : product, quantity: item.quantity, unitPrice };
    });

    const subtotal = validated.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const tax = 0;
    const total = subtotal + tax;
    const orderNumber = `SSF-${Date.now().toString().slice(-8)}`;
    const supabase = createClient(url, serviceRole, { auth: { persistSession: false } });
    const { data: customerRow, error: customerError } = await supabase.from("customers").insert({
      full_name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      zip: customer.zip,
    }).select("id").single();
    if (customerError) throw customerError;

    const { data: orderRow, error: orderError } = await supabase.from("orders").insert({
      order_number: orderNumber,
      customer_id: customerRow.id,
      status: "New Order",
      payment_method: null,
      payment_status: "Awaiting Payment",
      subtotal,
      processing_cost: 0,
      delivery_cost: 0,
      tax,
      total,
      purchase_terms_accepted: true,
      collection_preference: customer.preference,
      preferred_date: customer.date || null,
      instructions: customer.instructions || "",
    }).select("id").single();
    if (orderError) throw orderError;

    const { error: itemsError } = await supabase.from("order_items").insert(
      validated.map((item) => ({
        order_id: orderRow.id,
        product_id: item.product.id,
        product_name: item.product.name,
        quantity: item.quantity,
        unit_price: item.unitPrice,
        subtotal: item.unitPrice * item.quantity,
      })),
    );
    if (itemsError) throw itemsError;

    return NextResponse.json({ orderNumber, total, paymentStatus: "Awaiting Payment" });
  } catch (error) {
    console.error("Order creation failed.", error);
    return NextResponse.json({ error: "Unable to create order. No confirmation was issued." }, { status: 500 });
  }
}
