import Link from 'next/link';
import { requireUser } from '../../../lib/auth.js';
import { query } from '../../../lib/db.js';
import { publisherCode } from '../../../lib/importer.js';
import { canManageUsers } from '../../../lib/permissions.js';
export const dynamic = 'force-dynamic';
export default async function Publishers({ searchParams }) {
  const user = await requireUser();
  const { q = '', page = '1' } = await searchParams;
  const n = Math.max(1, parseInt(page, 10) || 1);
  const all = ['super_admin', 'management'].includes(user.role);
  const rows = await query(`select id,company_name,first_name,last_name,email,country,website_status,website_manager,
    count(*) over()::int total from publisher_profiles
    where ($1 or assigned_manager_id=$2) and ($3='' or concat_ws(' ',company_name,first_name,last_name,email,phone,website_publisher_id,website_manager,'DC-'||lpad(id::text,greatest(6,length(id::text)),'0')) ilike '%'||$3||'%')
    order by company_name, id limit 50 offset $4`, [all, user.id, q.trim(), (n - 1) * 50]);
  const link = (p) => `/publishers?q=${encodeURIComponent(q)}&page=${p}`;
  return (
    <>
      <h1>Publishers</h1>
      <form className="row">
        <input name="q" defaultValue={q} placeholder="Name, company, email, phone, manager, ID" />
        <button>Search</button>
        {canManageUsers(user) && <Link href="/publishers/import">Import CSV</Link>}
      </form>
      <p>{rows[0]?.total ?? 0} publishers found</p>
      <table><thead><tr>{['ID', 'Company', 'Name', 'Email', 'Country', 'Website status', 'Manager'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((p) => <tr key={p.id}><td>{publisherCode(p.id)}</td><td>{p.company_name}</td><td>{p.first_name} {p.last_name}</td><td>{p.email}</td><td>{p.country}</td><td>{p.website_status}</td><td>{p.website_manager}</td></tr>)}</tbody></table>
      <p className="row">{n > 1 && <Link href={link(n - 1)}>Previous</Link>}{rows[0] && n * 50 < rows[0].total && <Link href={link(n + 1)}>Next</Link>}</p>
    </>
  );
}
