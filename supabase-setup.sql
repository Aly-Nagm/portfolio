-- Run this entire script in Supabase > SQL Editor.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text,
  description text not null,
  github_url text,
  demo_url text,
  image_url text,
  certificate_url text,
  simulation text default 'none',
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;

-- Anyone can read published portfolio projects.
drop policy if exists "Public can view published projects" on public.projects;
create policy "Public can view published projects" on public.projects
for select using (published = true or (auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');

-- Only the designated admin email can create, update, or delete.
drop policy if exists "Admin can insert projects" on public.projects;
create policy "Admin can insert projects" on public.projects
for insert with check ((auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');
drop policy if exists "Admin can update projects" on public.projects;
create policy "Admin can update projects" on public.projects
for update using ((auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg')
with check ((auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');
drop policy if exists "Admin can delete projects" on public.projects;
create policy "Admin can delete projects" on public.projects
for delete using ((auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');

-- Create a PUBLIC bucket for portfolio images and certificates.
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do update set public = true;

-- Public can view uploaded portfolio assets.
drop policy if exists "Public can view portfolio media" on storage.objects;
create policy "Public can view portfolio media" on storage.objects
for select using (bucket_id = 'portfolio-media');

-- Only the portfolio admin can upload, update, or delete files in this bucket.
drop policy if exists "Admin can upload portfolio media" on storage.objects;
create policy "Admin can upload portfolio media" on storage.objects
for insert with check (bucket_id = 'portfolio-media' and (auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');
drop policy if exists "Admin can update portfolio media" on storage.objects;
create policy "Admin can update portfolio media" on storage.objects
for update using (bucket_id = 'portfolio-media' and (auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg')
with check (bucket_id = 'portfolio-media' and (auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');
drop policy if exists "Admin can delete portfolio media" on storage.objects;
create policy "Admin can delete portfolio media" on storage.objects
for delete using (bucket_id = 'portfolio-media' and (auth.jwt() ->> 'email') = 'ali.mohamed.25030182@iu.edu.eg');
