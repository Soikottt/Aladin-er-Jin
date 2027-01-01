-- Re-key rows imported by Slug to email + registration time.
update publisher_profiles p set website_publisher_id = k.key || case when k.n > 1 then '#' || k.n else '' end
from (select id, key, row_number() over (partition by key order by id) n from (
  select id, lower(coalesce(website_data->>'Email','')) || '|' || coalesce(website_data->>'Created At','') as key
  from publisher_profiles where website_data ? 'Email') s) k
where p.id = k.id and k.key <> '|';
