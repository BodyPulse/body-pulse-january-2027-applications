-- Run this in the NEW Supabase project's SQL Editor.
-- Public applicants can submit through the anon key; they cannot read or update records.
create extension if not exists pgcrypto;

create table if not exists public.january_2027_applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  email text not null,
  phone text not null,
  training_interest text not null check (training_interest in ('group','private','both')),
  goals text not null,
  experience text,
  availability text not null,
  why_body_pulse text,
  language text not null default 'en' check (language in ('en','fr')),
  status text not null default 'pending' check (status in ('pending','approved','declined'))
);

alter table public.january_2027_applications enable row level security;

drop policy if exists "Public can submit applications" on public.january_2027_applications;
create policy "Public can submit applications"
on public.january_2027_applications
for insert
to anon, authenticated
with check (
  length(trim(full_name)) > 1
  and length(trim(email)) > 3
  and length(trim(phone)) > 5
);

-- Intentionally no public SELECT, UPDATE, or DELETE policy.
-- Admin review should be implemented using authenticated admin access or a server-side function.
