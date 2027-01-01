import { parseCsv } from './csv.js';
const required = ['Email', 'Created At', 'Company', 'Name', 'Manager', 'Status'];

export function prepare(text) {
  const [headers = [], ...lines] = parseCsv(text);
  const names = headers.map((h) => h.trim());
  const missing = required.filter((h) => !names.includes(h));
  if (missing.length) throw new Error(`Missing columns: ${missing.join(', ')}`);
  const rows = [], errors = [], seen = new Map();
  lines.forEach((line, i) => {
    const raw = Object.fromEntries(names.map((h, j) => [h, (line[j] ?? '').trim()]));
    // The export has no ID: email + registration time identifies a row. Identical pairs are numbered, never dropped.
    let base = `${raw.Email.toLowerCase()}|${raw['Created At']}`;
    if (base === '|') base = [raw.Company, raw.Name, raw['Phone Number']].join('|').toLowerCase();
    if (line.length !== names.length) errors.push(`Row ${i + 2}: wrong number of columns`);
    else {
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);
      const key = n > 1 ? `${base}#${n}` : base;
      rows.push({
        website_publisher_id: key,
        company_name: raw.Company || raw.Name || '(no company)',
        first_name: raw['First Name'], last_name: raw['Last Name'], email: raw.Email.toLowerCase(),
        phone: raw['Phone Number'], country: raw.Country, city: raw.City,
        website_status: raw.Status, website_manager: raw.Manager, website_data: raw,
      });
    }
  });
  return { rows, errors, total: lines.length };
}

const cols = 'website_publisher_id,company_name,first_name,last_name,email,phone,country,city,website_status,website_manager,website_data';
const types = cols.split(',').map((c) => `${c} ${c === 'website_data' ? 'jsonb' : 'text'}`).join(',');
const incoming = `jsonb_to_recordset($1::jsonb) as r(${types})`;

export const historySql = `insert into publisher_manager_history(publisher_id,previous_manager,new_manager,changed_by)
  select p.id, p.website_manager, r.website_manager, $2::bigint from ${incoming}
  join publisher_profiles p using (website_publisher_id)
  where p.website_manager is distinct from r.website_manager`;
// Only website-owned columns are updated; internal status and assignment are never touched.
export const upsertSql = `insert into publisher_profiles(${cols}) select ${cols} from ${incoming}
  on conflict (website_publisher_id) do update set
  ${cols.split(',').slice(1).map((c) => `${c}=excluded.${c}`).join(',')}, updated_at=now()`;

export async function save(client, rows, userId) {
  for (let i = 0; i < rows.length; i += 500) {
    const batch = JSON.stringify(rows.slice(i, i + 500));
    await client.query(historySql, [batch, userId]);
    await client.query(upsertSql, [batch]);
  }
}

export const publisherCode = (id) => `DC-${String(id).padStart(6, '0')}`;

// Shared emails are imported, and counted so a person can review them.
export function countSharedEmails(rows) {
  const n = new Map();
  for (const r of rows) if (r.email) n.set(r.email, (n.get(r.email) ?? 0) + 1);
  return rows.filter((r) => n.get(r.email) > 1).length;
}
