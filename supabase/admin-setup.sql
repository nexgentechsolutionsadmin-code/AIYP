-- Run this in Supabase Dashboard > SQL Editor.
-- This setup authorizes mseenivasan7410@gmail.com.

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

insert into public.admin_users (user_id)
select id
from auth.users
where lower(email) = lower('mseenivasan7410@gmail.com')
on conflict (user_id) do nothing;
