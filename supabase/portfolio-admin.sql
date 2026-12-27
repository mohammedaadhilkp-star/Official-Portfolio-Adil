create table if not exists public.portfolio_content (
  page_key text primary key,
  revision integer not null check (revision > 0),
  record jsonb not null
);

alter table public.portfolio_content enable row level security;
revoke all on public.portfolio_content from public, anon, authenticated;
grant select, insert, update on public.portfolio_content to service_role;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media', 'portfolio-media', true, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
on conflict (id) do nothing;
