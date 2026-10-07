create table public.profiles (
	id uuid primary key references auth.users (id),
	pseudonym text not null,
	created_at timestamptz not null default now(),
	constraint profiles_pseudonym_not_blank check (btrim(pseudonym) <> '')
);

create table public.classes (
	id uuid primary key default gen_random_uuid(),
	name text not null,
	created_at timestamptz not null default now(),
	constraint classes_name_not_blank check (btrim(name) <> '')
);

create table public.class_members (
	class_id uuid not null references public.classes (id),
	user_id uuid not null references public.profiles (id),
	role text not null check (role in ('student', 'moderator', 'administrator')),
	joined_at timestamptz not null default now(),
	primary key (class_id, user_id)
);

create index class_members_user_id_idx on public.class_members (user_id);

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;

revoke all on table public.profiles, public.classes, public.class_members
	from public, anon, authenticated;
