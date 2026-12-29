create table if not exists public.product_categories (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  sort_order int default 0,
  active boolean default true
);

create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  category text not null,
  description text,
  price numeric(12,2),
  price_method text default 'fixed',
  stock integer not null default 0 check (stock >= 0),
  kind text not null,
  availability text not null default 'Available',
  image_url text,
  breed text,
  age text,
  sex text,
  weight text,
  identification text,
  hanging_weight text,
  packaged_weight text,
  processing text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id text references public.products(id) on delete cascade,
  image_url text not null,
  sort_order int default 0
);

create table if not exists public.cart_sessions (
  id uuid primary key default gen_random_uuid(),
  session_key text unique not null,
  items jsonb not null default '[]'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  address text,
  city text,
  state text,
  zip text,
  created_at timestamptz default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_id uuid references public.customers(id),
  status text not null default 'New Order',
  payment_method text,
  payment_status text not null default 'Awaiting Payment',
  subtotal numeric(12,2) not null,
  processing_cost numeric(12,2) default 0,
  delivery_cost numeric(12,2) default 0,
  tax numeric(12,2) default 0,
  total numeric(12,2) not null,
  purchase_terms_accepted boolean not null default false,
  collection_preference text,
  preferred_date date,
  instructions text,
  created_at timestamptz default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text,
  product_name text not null,
  quantity int not null check (quantity > 0),
  unit_price numeric(12,2) not null,
  subtotal numeric(12,2) not null
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  provider text,
  provider_payment_id text,
  amount numeric(12,2),
  status text not null default 'Awaiting Payment',
  verified_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  product_id text references public.products(id),
  customer_id uuid references public.customers(id),
  quantity int not null default 1,
  status text not null default 'Pending',
  expires_at timestamptz,
  created_at timestamptz default now()
);

create table if not exists public.ranch_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table public.products enable row level security;
alter table public.product_categories enable row level security;
alter table public.product_images enable row level security;
alter table public.cart_sessions enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.reservations enable row level security;
alter table public.ranch_settings enable row level security;

create policy "public read products" on public.products for select using (true);
create policy "public read categories" on public.product_categories for select using (active);
create policy "public read images" on public.product_images for select using (true);
create policy "public read ranch settings" on public.ranch_settings for select using (true);
