import { NextRequest, NextResponse } from "next/server";

export function GET(request: NextRequest) {
  const zip = request.nextUrl.searchParams.get("zip")?.trim() || "";
  if (!/^[0-9]{5}(?:-[0-9]{4})?$/.test(zip)) {
    return NextResponse.json(
      { available: false, message: "Enter a valid U.S. ZIP code." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    available: false,
    message: "No online delivery zones are configured. Contact the ranch to confirm whether collection or delivery can be arranged; no delivery promise is made online.",
  });
}
