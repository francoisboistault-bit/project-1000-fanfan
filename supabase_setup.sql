-- PROJECT 1000 FANFAN — Supabase setup
create table if not exists public.fanfan_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  activities jsonb not null default '[]'::jsonb,
  trophies jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.fanfan_saves enable row level security;

drop policy if exists "Chaque utilisateur accede a ses donnees" on public.fanfan_saves;
create policy "Chaque utilisateur accede a ses donnees"
on public.fanfan_saves
for all
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

grant select, insert, update, delete on public.fanfan_saves to authenticated;
