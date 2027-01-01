import { redirect } from 'next/navigation';
import { requireUser } from '../../../lib/auth.js';
import { query } from '../../../lib/db.js';
import { hashPassword } from '../../../lib/password.js';
import { roles, canManageUsers } from '../../../lib/permissions.js';
export const dynamic = 'force-dynamic';

async function admin() {
  const user = await requireUser();
  if (!canManageUsers(user)) redirect('/dashboard');
  return user;
}
async function addUser(form) {
  'use server';
  const me = await admin();
  const [name, email, password, role] = ['name', 'email', 'password', 'role'].map((k) => String(form.get(k) ?? ''));
  if (!name.trim() || !email.includes('@') || password.length < 12 || !roles.includes(role)) redirect('/user-management?error=invalid');
  const rows = await query(`with u as (insert into users(name,email,password_hash,role) values ($1,$2,$3,$4)
    on conflict (email) do nothing returning id)
    insert into audit_logs(user_id,action,entity,entity_id) select $5,'user.created','user',id::text from u returning id`,
    [name.trim(), email.trim().toLowerCase(), hashPassword(password), role, me.id]);
  redirect(rows.length ? '/user-management' : '/user-management?error=exists');
}
async function setActive(form) {
  'use server';
  const me = await admin();
  const id = String(form.get('id'));
  if (id !== String(me.id)) await query(`with u as (update users set active = not active where id=$1 returning id, active)
    insert into audit_logs(user_id,action,entity,entity_id,details)
    select $2,'user.active_changed','user',id::text,jsonb_build_object('active',active) from u`, [id, me.id]);
  redirect('/user-management');
}
export default async function Users({ searchParams }) {
  const me = await admin();
  const { error } = await searchParams;
  const users = await query('select id,name,email,role,active from users order by name');
  return (
    <>
      <h1>User management</h1>
      {error && <p role="alert">{error === 'exists' ? 'That email already has an account.' : 'Enter a name, an email, a role and a password of 12 or more characters.'}</p>}
      <form action={addUser} className="row">
        <label>Name<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Password<input name="password" type="password" minLength={12} required autoComplete="new-password" /></label>
        <label>Role<select name="role" defaultValue="viewer">{roles.map((r) => <option key={r} value={r}>{r.replace('_', ' ')}</option>)}</select></label>
        <button>Add user</button>
      </form>
      <table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Access</th></tr></thead>
        <tbody>{users.map((u) => (
          <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role.replace('_', ' ')}</td>
            <td>{String(u.id) === String(me.id) ? 'You' : (
              <form action={setActive}><input type="hidden" name="id" value={u.id} /><button>{u.active ? 'Deactivate' : 'Reactivate'}</button></form>
            )}</td></tr>
        ))}</tbody></table>
    </>
  );
}
