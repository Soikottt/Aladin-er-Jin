import { requireUser } from '../../../lib/auth.js';
import { query } from '../../../lib/db.js';
export const dynamic = 'force-dynamic';
export default async function Dashboard() {
  const user = await requireUser();
  const own = user.role === 'affiliate_manager';
  const rows = await query(`select status, count(*)::int n from publisher_profiles
    ${own ? 'where assigned_manager_id=$1' : ''} group by status order by status`, own ? [user.id] : []);
  const total = rows.reduce((a, r) => a + r.n, 0);
  return (
    <>
      <h1>Dashboard</h1>
      <p>{own ? 'Publishers assigned to you' : 'All publishers'}: <b>{total}</b></p>
      {total === 0 ? <p>No publishers yet. CSV import arrives in Milestone 2.</p> : (
        <table><thead><tr><th>Status</th><th>Publishers</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.status}><td>{r.status}</td><td>{r.n}</td></tr>)}</tbody></table>
      )}
    </>
  );
}
