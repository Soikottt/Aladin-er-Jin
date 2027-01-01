import { redirect } from 'next/navigation';
import { requireUser } from '../../../../lib/auth.js';
import { pool } from '../../../../lib/db.js';
import { canManageUsers } from '../../../../lib/permissions.js';
import { prepare, save, countSharedEmails } from '../../../../lib/importer.js';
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
    const found = await client.query('select count(*)::int n from publisher_profiles where website_publisher_id = any($1)', [rows.map((r) => r.website_publisher_id)]);
    const old = found.rows[0].n;
    const summary = `${total} rows: ${rows.length - old} new, ${old} to update, ${countSharedEmails(rows)} share an email, ${errors.length} skipped.`;
    if (form.get('mode') !== 'import') return { message: `Check only, nothing saved. ${summary}`, errors: errors.slice(0, 50) };
    await client.query('begin');
    await save(client, rows, user.id);
    await client.query(`insert into audit_logs(user_id,action,details) values ($1,'publishers.imported',$2)`, [user.id, { total, saved: rows.length, skipped: errors.length }]);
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
