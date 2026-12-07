create table if not exists public.site_config (
  id text primary key,
  site_name text not null default 'Pustaka WebBook',
  site_tagline text not null default 'Portal Buku Interaktif & Digital',
  admin_whatsapp text not null default '6285794506290',
  admin_email text not null default 'yanaroyana462@gmail.com',
  logo_url text,
  favicon_url text,
  primary_color text not null default '#4f46e5',
  secondary_color text not null default '#7c3aed',
  accent_color text not null default '#f59e0b',
  donate_enabled boolean not null default true,
  donate_provider text not null default 'DANA',
  donate_name text not null default 'Yana Royana',
  donate_number text not null default '085794506290',
  donate_qris_url text,
  footer_text text not null default 'Portal Buku Interaktif & Digital',
  updated_at timestamptz not null default now()
);

insert into public.site_config (id)
values ('main')
on conflict (id) do nothing;

alter table public.site_config enable row level security;

drop policy if exists "Site config dapat dibaca publik" on public.site_config;
create policy "Site config dapat dibaca publik"
on public.site_config
for select
to anon, authenticated
using (true);

drop policy if exists "Admin dapat mengubah konfigurasi situs" on public.site_config;
create policy "Admin dapat mengubah konfigurasi situs"
on public.site_config
for all
to authenticated
using (auth.jwt() ->> 'email' = 'yanaroyana462@gmail.com')
with check (auth.jwt() ->> 'email' = 'yanaroyana462@gmail.com');
