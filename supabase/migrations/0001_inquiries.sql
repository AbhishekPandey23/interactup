-- Inquiries from the college, brand, volunteer and contact forms.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- The website may only INSERT. Nobody can read rows with the public key; the team reads them in the dashboard.

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('college', 'brand', 'volunteer', 'contact')),
  name text check (char_length(name) <= 200),
  email text check (char_length(email) <= 320),
  phone text check (char_length(phone) <= 40),
  organisation text check (char_length(organisation) <= 300),
  message text check (char_length(message) <= 4000),
  details jsonb not null default '{}'::jsonb check (octet_length(details::text) <= 8000),
  page text check (char_length(page) <= 200),
  status text not null default 'new' check (status in ('new', 'contacted', 'closed'))
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_kind_status_idx on public.inquiries (kind, status);

alter table public.inquiries enable row level security;

-- The site's server action uses the publishable (anon) key: allow inserting new rows only.
grant insert on table public.inquiries to anon;

drop policy if exists "Website can submit inquiries" on public.inquiries;
create policy "Website can submit inquiries"
  on public.inquiries
  for insert
  to anon
  with check (status = 'new');
