import { parseCsv } from './csv.js';
const required = ['Slug', 'Email', 'Company', 'Name', 'Manager', 'Status'];

export function prepare(text) {
  const [headers = [], ...lines] = parseCsv(text);
  const names = headers.map((h) => h.trim());
  const missing = required.filter((h) => !names.includes(h));
  if (missing.length) throw new Error(`Missing columns: ${missing.join(', ')}`);
  const rows = [], errors = [], seen = new Set();
  lines.forEach((line, i) => {
    const raw = Object.fromEntries(names.map((h, j) => [h, (line[j] ?? '').trim()]));
    const slug = raw.Slug;
    if (line.length !== names.length) errors.push(`Row ${i + 2}: wrong number of columns`);
    else if (!slug) errors.push(`Row ${i + 2}: empty Slug`);
    else if (seen.has(slug)) errors.push(`Row ${i + 2}: repeated Slug`);
    else {
      seen.add(slug);
      rows.push({
        website_publisher_id: slug,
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

// A new Slug with a known or repeated email is held back for a person to review.
export function holdDuplicates(rows, existing) {
  const slugs = new Set(existing.map((p) => p.website_publisher_id));
  const owner = new Map(existing.filter((p) => p.email).map((p) => [p.email, publisherCode(p.id)]));
  const safe = [], held = [];
  for (const r of rows) {
    if (!slugs.has(r.website_publisher_id) && r.email && owner.has(r.email)) {
      held.push(`Held: Slug "${r.website_publisher_id}" has the same email as ${owner.get(r.email)}`);
    } else {
      safe.push(r);
      if (r.email) owner.set(r.email, `Slug "${r.website_publisher_id}"`);
    }
  }
  return { safe, held };
}
