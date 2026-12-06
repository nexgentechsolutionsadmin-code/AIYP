-- Run this in Supabase Dashboard > SQL Editor before using registration, login, or admin features.
-- After running this file, run supabase/admin-setup.sql to authorize admin users.

create extension if not exists pgcrypto;

-- Cleanup any legacy/broken policies on our tables (e.g., 3-part "public.table.col" references)
do $$
declare
  pol record;
  trig record;
begin
  for pol in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('admin_users', 'site_settings', 'members')
  loop
    execute format('drop policy if exists %I on %I.%I', pol.policyname, pol.schemaname, pol.tablename);
  end loop;

  for pol in
    select policyname
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and (
        coalesce(qual, '') ilike '%member-photos%'
        or coalesce(with_check, '') ilike '%member-photos%'
        or coalesce(qual, '') ilike '%site-images%'
        or coalesce(with_check, '') ilike '%site-images%'
        or coalesce(qual, '') ilike '%public.%'
        or coalesce(with_check, '') ilike '%public.%'
      )
  loop
    execute format('drop policy if exists %I on storage.objects', pol.policyname);
  end loop;

  if to_regclass('public.members') is not null then
    for trig in
      select tgname
      from pg_trigger
      where tgrelid = 'public.members'::regclass
        and not tgisinternal
    loop
      execute format('drop trigger if exists %I on public.members', trig.tgname);
    end loop;
  end if;
end $$;

-- 1. Admin users table (also ensured by admin-setup.sql)
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
grant select on table public.admin_users to authenticated;

drop policy if exists "Admin users can read their own authorization" on public.admin_users;
create policy "Admin users can read their own authorization"
  on public.admin_users
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Helper function for RLS admin checks
create or replace function public.is_aiyp_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
  );
$$;

grant execute on function public.is_aiyp_admin() to anon, authenticated;

-- 2. Public site settings (single row id = 1)
create table if not exists public.site_settings (
  id integer primary key check (id = 1),
  title text not null default '',
  hero_text text not null default '',
  announcement_text text not null default '',
  hero_bg_url text not null default 'assets/leader_stage_flag.png',
  party_logo_url text not null default 'assets/aiyp_handshake_logo.png',
  leader_photo_url text not null default 'assets/leader_gandhi_ramesh_cutout.png',
  card_bg_url text not null default 'assets/aiyp_handshake_logo.png',
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.site_settings (
  id,
  title,
  hero_text,
  announcement_text,
  hero_bg_url,
  party_logo_url,
  leader_photo_url,
  card_bg_url
)
values (
  1,
  'ALL INDIA YOUTH PARTY | அகில இந்திய இளைஞர் கட்சி',
  '',
  '',
  'assets/leader_stage_flag.png',
  'assets/aiyp_handshake_logo.png',
  'assets/leader_gandhi_ramesh_cutout.png',
  'assets/aiyp_handshake_logo.png'
)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;
grant select on table public.site_settings to anon, authenticated;
grant insert, update on table public.site_settings to authenticated;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can insert site settings" on public.site_settings;
create policy "Admins can insert site settings"
  on public.site_settings
  for insert
  to authenticated
  with check (public.is_aiyp_admin());

drop policy if exists "Admins can update site settings" on public.site_settings;
create policy "Admins can update site settings"
  on public.site_settings
  for update
  to authenticated
  using (public.is_aiyp_admin())
  with check (public.is_aiyp_admin());

-- 3. Members directory & digital membership IDs
create sequence if not exists public.aiyp_member_id_seq start with 1001;
grant usage, select on sequence public.aiyp_member_id_seq to authenticated;

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid not null unique references auth.users(id) on delete cascade,
  member_id text not null unique,
  name text not null,
  email text not null unique,
  phone text not null unique,
  state text not null,
  state_code text not null default 'IN',
  district text not null,
  constituency text not null default '',
  blood_group text not null,
  address text not null,
  photo_path text,
  issue_date date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.members add column if not exists state_code text not null default 'IN';
alter table public.members add column if not exists constituency text not null default '';
alter table public.members add column if not exists photo_path text;
alter table public.members add column if not exists issue_date date not null default current_date;
alter table public.members add column if not exists updated_at timestamptz not null default now();

create or replace function public.assign_aiyp_member_defaults()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  seq_val bigint;
  code_prefix text;
begin
  new.email := lower(trim(new.email));
  new.phone := regexp_replace(coalesce(new.phone, ''), '\D', '', 'g');
  code_prefix := upper(regexp_replace(coalesce(nullif(trim(new.state_code), ''), 'IN'), '[^A-Za-z]', '', 'g'));
  if code_prefix = '' then
    code_prefix := 'IN';
  end if;

  if new.member_id is null or trim(new.member_id) = '' then
    seq_val := nextval('public.aiyp_member_id_seq');
    new.member_id := format('AIYP-%s-%s', code_prefix, lpad(seq_val::text, 6, '0'));
  end if;

  if new.issue_date is null then
    new.issue_date := current_date;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_assign_aiyp_member_defaults on public.members;
create trigger trg_assign_aiyp_member_defaults
  before insert on public.members
  for each row
  execute function public.assign_aiyp_member_defaults();

alter table public.members enable row level security;
grant select, insert, update, delete on table public.members to authenticated;

drop policy if exists "Members read own record or admins read all" on public.members;
create policy "Members read own record or admins read all"
  on public.members
  for select
  to authenticated
  using (auth.uid() = auth_user_id or public.is_aiyp_admin());

drop policy if exists "Authenticated users insert own member record" on public.members;
create policy "Authenticated users insert own member record"
  on public.members
  for insert
  to authenticated
  with check (
    auth.uid() = auth_user_id
    and lower(email) = lower(coalesce(auth.jwt() ->> 'email', ''))
  );

drop policy if exists "Members update own record" on public.members;
create policy "Members update own record"
  on public.members
  for update
  to authenticated
  using (auth.uid() = auth_user_id or public.is_aiyp_admin())
  with check (auth.uid() = auth_user_id or public.is_aiyp_admin());

drop policy if exists "Admins delete member records" on public.members;
create policy "Admins delete member records"
  on public.members
  for delete
  to authenticated
  using (public.is_aiyp_admin());

-- 4. Storage buckets & policies
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do update set public = true;

insert into storage.buckets (id, name, public)
values ('member-photos', 'member-photos', false)
on conflict (id) do update set public = false;

drop policy if exists "Public can view site images" on storage.objects;
create policy "Public can view site images"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'site-images');

drop policy if exists "Admins manage site images" on storage.objects;
create policy "Admins manage site images"
  on storage.objects
  for all
  to authenticated
  using (bucket_id = 'site-images' and public.is_aiyp_admin())
  with check (bucket_id = 'site-images' and public.is_aiyp_admin());

drop policy if exists "Members and admins read member photos" on storage.objects;
create policy "Members and admins read member photos"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'member-photos'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_aiyp_admin()
    )
  );

drop policy if exists "Members upload own photo" on storage.objects;
create policy "Members upload own photo"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'member-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Members update own photo" on storage.objects;
create policy "Members update own photo"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'member-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  )
  with check (
    bucket_id = 'member-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Members and admins delete member photos" on storage.objects;
create policy "Members and admins delete member photos"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'member-photos'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_aiyp_admin()
    )
  );
