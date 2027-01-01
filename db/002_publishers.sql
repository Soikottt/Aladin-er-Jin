alter table publisher_profiles
  add first_name text, add last_name text, add email text, add phone text,
  add country text, add city text, add website_status text, add website_manager text,
  add website_data jsonb not null default '{}', add updated_at timestamptz;
create table publisher_manager_history (
  id bigint generated always as identity primary key,
  publisher_id bigint not null references publisher_profiles(id),
  previous_manager text, new_manager text,
  changed_by bigint references users(id),
  changed_at timestamptz not null default now()
);
create trigger manager_history_append_only before update or delete on publisher_manager_history
  for each row execute function forbid_change();
