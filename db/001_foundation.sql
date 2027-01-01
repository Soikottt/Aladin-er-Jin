create table users (
  id bigint generated always as identity primary key,
  email text not null unique check (email = lower(email)),
  name text not null,
  password_hash text not null,
  role text not null check (role in ('super_admin','management','affiliate_manager','qc_manager','viewer')),
  active boolean not null default true,
  failed_logins int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);
create table sessions (
  token_hash text primary key,
  user_id bigint not null references users(id) on delete cascade,
  expires_at timestamptz not null
);
create table publisher_profiles (
  id bigint generated always as identity primary key,
  website_publisher_id text unique,
  company_name text not null,
  status text not null default 'new' check (status in ('new','potential','onboarding','testing','active','paused','inactive','blacklisted')),
  assigned_manager_id bigint references users(id),
  created_at timestamptz not null default now()
);
create table audit_logs (
  id bigint generated always as identity primary key,
  user_id bigint references users(id),
  action text not null,
  entity text,
  entity_id text,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create function forbid_change() returns trigger language plpgsql as $$
begin raise exception '% is append-only', tg_table_name; end $$;
create trigger audit_append_only before update or delete on audit_logs
  for each row execute function forbid_change();
