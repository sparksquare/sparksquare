-- Update or add the confirmed fixed-price beef packages without deleting historical records.

update public.products
set
  category = 'Half Beef',
  price = 950,
  price_method = 'fixed',
  availability = 'Available',
  kind = 'beef',
  image_url = '/images/beef-half.jpg',
  updated_at = now()
where lower(trim(name)) = 'half cow';

update public.products
set
  category = 'Half Beef',
  price = 1150,
  price_method = 'fixed',
  availability = 'Available',
  kind = 'beef',
  image_url = '/images/beef-half.jpg',
  updated_at = now()
where lower(trim(name)) = 'half steer';

update public.products
set
  category = 'Full Beef',
  price = 1800,
  price_method = 'fixed',
  availability = 'Available',
  kind = 'beef',
  image_url = '/images/beef-full.jpg',
  updated_at = now()
where lower(trim(name)) = 'whole cow';

update public.products
set
  category = 'Full Beef',
  price = 2200,
  price_method = 'fixed',
  availability = 'Available',
  kind = 'beef',
  image_url = '/images/beef-full.jpg',
  updated_at = now()
where lower(trim(name)) = 'whole steer';

insert into public.products (id, slug, name, category, description, price, price_method, stock, kind, availability, image_url)
select v.id, v.slug, v.name, v.category, v.description, v.price, v.price_method, v.stock, v.kind, v.availability, v.image_url
from (values
  ('beef-half-cow', 'half-cow', 'Half Cow', 'Half Beef', 'Fixed-price half cow beef package.', 950::numeric, 'fixed', 1, 'beef', 'Available', '/images/beef-half.jpg'),
  ('beef-half-steer', 'half-steer', 'Half Steer', 'Half Beef', 'Fixed-price half steer beef package.', 1150::numeric, 'fixed', 1, 'beef', 'Available', '/images/beef-half.jpg'),
  ('beef-whole-cow', 'whole-cow', 'Whole Cow', 'Full Beef', 'Fixed-price whole cow beef package.', 1800::numeric, 'fixed', 1, 'beef', 'Available', '/images/beef-full.jpg'),
  ('beef-whole-steer', 'whole-steer', 'Whole Steer', 'Full Beef', 'Fixed-price whole steer beef package.', 2200::numeric, 'fixed', 1, 'beef', 'Available', '/images/beef-full.jpg')
) as v(id, slug, name, category, description, price, price_method, stock, kind, availability, image_url)
where not exists (
  select 1 from public.products p
  where lower(trim(p.name)) = lower(trim(v.name))
)
on conflict (id) do update set
  slug = excluded.slug,
  name = excluded.name,
  category = excluded.category,
  description = excluded.description,
  price = excluded.price,
  price_method = excluded.price_method,
  kind = excluded.kind,
  availability = excluded.availability,
  image_url = excluded.image_url,
  updated_at = now();

-- Hide unmatched existing beef listings in public catalogues. Rows remain for history/orders.
update public.products
set availability = 'Unavailable', updated_at = now()
where category in ('Half Beef', 'Full Beef')
  and lower(trim(name)) not in ('half cow', 'half steer', 'whole cow', 'whole steer');
