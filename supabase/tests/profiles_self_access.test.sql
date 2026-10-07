begin;

create extension if not exists pgtap with schema extensions;

select extensions.plan(37);

select extensions.lives_ok(
  $$insert into auth.users (id, aud, role, email)
    values (
      '11111111-1111-4111-8111-111111111111',
      'authenticated',
      'authenticated',
      'profile-self-a@example.invalid'
    )$$,
  'create fixture auth user A'
);
select extensions.lives_ok(
  $$insert into auth.users (id, aud, role, email)
    values (
      '22222222-2222-4222-8222-222222222222',
      'authenticated',
      'authenticated',
      'profile-self-b@example.invalid'
    )$$,
  'create fixture auth user B'
);

select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'id', 'SELECT'),
  'authenticated can select the profile id column'
);
select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'pseudonym', 'SELECT'),
  'authenticated can select the pseudonym column'
);
select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'created_at', 'SELECT'),
  'authenticated can select the created_at column'
);
select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'id', 'INSERT'),
  'authenticated can insert the profile id column'
);
select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'pseudonym', 'INSERT'),
  'authenticated can insert the pseudonym column'
);
select extensions.ok(
  not pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'created_at', 'INSERT'),
  'authenticated cannot explicitly insert created_at'
);
select extensions.ok(
  pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'pseudonym', 'UPDATE'),
  'authenticated can update the pseudonym column'
);
select extensions.ok(
  not pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'id', 'UPDATE'),
  'authenticated cannot update the id column'
);
select extensions.ok(
  not pg_catalog.has_column_privilege('authenticated', 'public.profiles', 'created_at', 'UPDATE'),
  'authenticated cannot update the created_at column'
);
select extensions.ok(
  not pg_catalog.has_table_privilege('authenticated', 'public.profiles', 'DELETE'),
  'authenticated cannot delete profiles'
);
select extensions.ok(
  not pg_catalog.has_table_privilege('anon', 'public.profiles', 'SELECT'),
  'anon has no table-level SELECT privilege'
);
select extensions.ok(
  not pg_catalog.has_table_privilege('anon', 'public.profiles', 'INSERT'),
  'anon has no table-level INSERT privilege'
);
select extensions.ok(
  not pg_catalog.has_table_privilege('anon', 'public.profiles', 'UPDATE'),
  'anon has no table-level UPDATE privilege'
);
select extensions.ok(
  not pg_catalog.has_table_privilege('anon', 'public.profiles', 'DELETE'),
  'anon has no table-level DELETE privilege'
);

set local request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
set local request.jwt.claims = '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}';
set local role authenticated;

select extensions.lives_ok(
  $$insert into public.profiles (id, pseudonym)
    values ('11111111-1111-4111-8111-111111111111', 'Etudiant A')$$,
  'A can create a profile with their own auth id'
);
select extensions.is(
  (select pseudonym from public.profiles where id = '11111111-1111-4111-8111-111111111111'),
  'Etudiant A',
  'A can read their own profile'
);
select extensions.lives_ok(
  $$update public.profiles
    set pseudonym = 'Etudiant A modifie'
    where id = '11111111-1111-4111-8111-111111111111'$$,
  'A can change their own pseudonym'
);
select extensions.is(
  (select pseudonym from public.profiles where id = '11111111-1111-4111-8111-111111111111'),
  'Etudiant A modifie',
  'A reads the changed pseudonym'
);

reset role;
set local request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
set local request.jwt.claims = '{"sub":"22222222-2222-4222-8222-222222222222","role":"authenticated"}';
set local role authenticated;

select extensions.lives_ok(
  $$insert into public.profiles (id, pseudonym)
    values ('22222222-2222-4222-8222-222222222222', 'Etudiant B')$$,
  'B can create a profile with their own auth id'
);
select extensions.is(
  (select pseudonym from public.profiles where id = '22222222-2222-4222-8222-222222222222'),
  'Etudiant B',
  'B can read their own profile'
);

reset role;
set local request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
set local request.jwt.claims = '{"sub":"11111111-1111-4111-8111-111111111111","role":"authenticated"}';
set local role authenticated;

select extensions.is(
  (select count(*) from public.profiles where id = '22222222-2222-4222-8222-222222222222'),
  0::bigint,
  'A cannot read B profile through RLS'
);
select extensions.is_empty(
  $$update public.profiles
    set pseudonym = 'Modification interdite par A'
    where id = '22222222-2222-4222-8222-222222222222'
    returning id$$,
  'A cannot update B profile through RLS'
);
select extensions.throws_ok(
  $$insert into public.profiles (id, pseudonym)
    values ('22222222-2222-4222-8222-222222222222', 'Usurpation par A')$$,
  '42501',
  NULL,
  'A cannot create a profile under B auth id'
);
select extensions.throws_ok(
  $$update public.profiles
    set id = '22222222-2222-4222-8222-222222222222'
    where id = '11111111-1111-4111-8111-111111111111'$$,
  '42501',
  NULL,
  'A cannot update their profile id'
);
select extensions.throws_ok(
  $$update public.profiles
    set created_at = now()
    where id = '11111111-1111-4111-8111-111111111111'$$,
  '42501',
  NULL,
  'A cannot update created_at'
);
select extensions.throws_ok(
  $$delete from public.profiles
    where id = '11111111-1111-4111-8111-111111111111'$$,
  '42501',
  NULL,
  'A cannot delete their profile'
);

reset role;
set local request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
set local request.jwt.claims = '{"sub":"22222222-2222-4222-8222-222222222222","role":"authenticated"}';
set local role authenticated;

select extensions.is(
  (select count(*) from public.profiles where id = '11111111-1111-4111-8111-111111111111'),
  0::bigint,
  'B cannot read A profile through RLS'
);
select extensions.is_empty(
  $$update public.profiles
    set pseudonym = 'Modification interdite par B'
    where id = '11111111-1111-4111-8111-111111111111'
    returning id$$,
  'B cannot update A profile through RLS'
);
select extensions.throws_ok(
  $$insert into public.profiles (id, pseudonym)
    values ('11111111-1111-4111-8111-111111111111', 'Usurpation par B')$$,
  '42501',
  NULL,
  'B cannot create a profile under A auth id'
);
select extensions.lives_ok(
  $$update public.profiles
    set pseudonym = 'Etudiant B modifie'
    where id = '22222222-2222-4222-8222-222222222222'$$,
  'B can change their own pseudonym'
);
select extensions.is(
  (select pseudonym from public.profiles where id = '22222222-2222-4222-8222-222222222222'),
  'Etudiant B modifie',
  'B reads the changed pseudonym'
);

reset role;
set local request.jwt.claim.sub = '';
set local request.jwt.claims = '{"role":"anon"}';
set local role anon;

select extensions.throws_ok(
  $$select id from public.profiles$$,
  '42501',
  NULL,
  'anon cannot read profiles'
);
select extensions.throws_ok(
  $$insert into public.profiles (id, pseudonym)
    values ('11111111-1111-4111-8111-111111111111', 'Visiteur')$$,
  '42501',
  NULL,
  'anon cannot create a profile'
);
select extensions.throws_ok(
  $$update public.profiles set pseudonym = 'Visiteur'$$,
  '42501',
  NULL,
  'anon cannot update profiles'
);
select extensions.throws_ok(
  $$delete from public.profiles$$,
  '42501',
  NULL,
  'anon cannot delete profiles'
);

reset role;
select * from extensions.finish();
rollback;
