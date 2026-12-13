create extension if not exists "pgcrypto";

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  headline text,
  about text,
  email text,
  phone text,
  location text,
  photo_url text,
  resume_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  subtitle text,
  short_description text,
  full_description text,
  problem_statement text,
  solution text,
  key_features text[],
  technologies text[],
  thumbnail_url text,
  screenshots text[],
  github_url text,
  live_url text,
  category text,
  completion_date date,
  status text default 'Completed',
  featured boolean default false,
  published boolean default false,
  display_order integer default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists certificates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  issuer text not null,
  issue_date date,
  category text,
  description text,
  file_url text,
  verification_url text,
  published boolean default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists skills (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  name text not null,
  display_order integer default 0,
  created_at timestamptz not null default now()
);

create table if not exists achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text,
  date date,
  description text,
  document_url text,
  display_order integer default 0,
  published boolean default true,
  created_at timestamptz not null default now()
);

create table if not exists job_simulations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  organization text,
  date date,
  description text,
  credential_url text,
  published boolean default true,
  display_order integer default 0,
  created_at timestamptz not null default now()
);

create table if not exists social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  url text not null,
  created_at timestamptz not null default now()
);

create table if not exists site_settings (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  value jsonb not null default '{}',
  updated_at timestamptz not null default now()
);

create index if not exists projects_published_order_idx on projects(published, display_order);
create index if not exists certificates_published_idx on certificates(published);
create index if not exists skills_order_idx on skills(display_order);

alter table profiles enable row level security;
alter table projects enable row level security;
alter table certificates enable row level security;
alter table skills enable row level security;
alter table achievements enable row level security;
alter table job_simulations enable row level security;
alter table social_links enable row level security;
alter table site_settings enable row level security;

-- Public reads are limited to published portfolio content.
create policy "public read published projects" on projects for select using (published = true);
create policy "public read published certificates" on certificates for select using (published = true);
create policy "public read skills" on skills for select using (true);
create policy "public read published achievements" on achievements for select using (published = true);
create policy "public read published job simulations" on job_simulations for select using (published = true);
create policy "public read social links" on social_links for select using (true);
create policy "public read profile" on profiles for select using (true);
create policy "public read site settings" on site_settings for select using (true);

-- Replace this email with the owner's authorized Supabase Auth email before deployment.
create policy "admin manage projects" on projects for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage certificates" on certificates for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage skills" on skills for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage achievements" on achievements for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage job simulations" on job_simulations for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage profiles" on profiles for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage social links" on social_links for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');
create policy "admin manage site settings" on site_settings for all
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');

insert into storage.buckets (id, name, public)
values
  ('profile-images', 'profile-images', false),
  ('project-images', 'project-images', false),
  ('certificates', 'certificates', false),
  ('resumes', 'resumes', false)
on conflict (id) do nothing;

-- Storage access: only the authorized account can upload or delete private portfolio files.
drop policy if exists "admin upload portfolio files" on storage.objects;
create policy "admin upload portfolio files" on storage.objects for insert
with check (
  (auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com'
  and bucket_id in ('profile-images', 'project-images', 'certificates', 'resumes')
);

drop policy if exists "admin update portfolio files" on storage.objects;
create policy "admin update portfolio files" on storage.objects for update
using ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com')
with check ((auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com');

drop policy if exists "admin delete portfolio files" on storage.objects;
create policy "admin delete portfolio files" on storage.objects for delete
using (
  (auth.jwt() ->> 'email') = 'rahulkumardayscame@gmail.com'
  and bucket_id in ('profile-images', 'project-images', 'certificates', 'resumes')
);

create or replace function update_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on profiles;
create trigger set_profiles_updated_at before update on profiles
for each row execute function update_updated_at();
drop trigger if exists set_projects_updated_at on projects;
create trigger set_projects_updated_at before update on projects
for each row execute function update_updated_at();
drop trigger if exists set_certificates_updated_at on certificates;
create trigger set_certificates_updated_at before update on certificates
for each row execute function update_updated_at();
drop trigger if exists set_site_settings_updated_at on site_settings;
create trigger set_site_settings_updated_at before update on site_settings
for each row execute function update_updated_at();
