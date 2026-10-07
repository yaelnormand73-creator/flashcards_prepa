grant select (id, pseudonym, created_at)
	on table public.profiles to authenticated;
grant insert (id, pseudonym)
	on table public.profiles to authenticated;
grant update (pseudonym)
	on table public.profiles to authenticated;

create policy profiles_select_own
	on public.profiles
	for select
	to authenticated
	using (id = (select auth.uid()));

create policy profiles_insert_own
	on public.profiles
	for insert
	to authenticated
	with check (id = (select auth.uid()));

create policy profiles_update_own_pseudonym
	on public.profiles
	for update
	to authenticated
	using (id = (select auth.uid()))
	with check (id = (select auth.uid()));
