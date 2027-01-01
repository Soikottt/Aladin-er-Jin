import { redirect } from 'next/navigation';
import { requireUser } from '../../../../lib/auth.js';
import { pool } from '../../../../lib/db.js';
import { canManageUsers } from '../../../../lib/permissions.js';
import { prepare, save, holdDuplicates } from '../../../../lib/importer.js';
import ImportForm from './form.jsx';

async function run(_, form) {
  'use server';
  const user = await requireUser();
  if (!canManageUsers(user)) redirect('/dashboard');
  let data;
  try { data = prepare(await form.get('file').text()); }
  catch (e) { return { message: e.message }; }
  const { rows, errors, total } = data;
  const client = await pool.connect();
  try {
    const existing = await client.query('select id,website_publisher_id,email from publisher_profiles');
    const { safe, held } = holdDuplicates(rows, existing.rows);
    const known = new Set(existing.rows.map((p) => p.website_publisher_id));
    const old = safe.filter((r) => known.has(r.website_publisher_id)).length;
    const summary = `${total} rows: ${safe.length - old} new, ${old} to update, ${held.length} held as possible duplicates, ${errors.length} skipped.`;
    errors.push(...held);
    if (form.get('mode') !== 'import') return { message: `Check only, nothing saved. ${summary}`, errors: errors.slice(0, 50) };
    await client.query('begin');
    await save(client, safe, user.id);
    await client.query(`insert into audit_logs(user_id,action,details) values ($1,'publishers.imported',$2)`, [user.id, { total, saved: safe.length, skipped: total - safe.length }]);
    await client.query('commit');
    return { message: `Imported. ${summary}`, errors: errors.slice(0, 50) };
  } catch (e) {
    await client.query('rollback');
    console.error('import failed', e.code);
    return { message: 'Import failed. Nothing was saved.' };
  } finally { client.release(); }
}
export default async function Page() {
  if (!canManageUsers(await requireUser())) redirect('/dashboard');
  return <><h1>Import publishers</h1><p>Upload the CSV export from the website admin. Check the file before importing.</p><ImportForm action={run} /></>;
}
