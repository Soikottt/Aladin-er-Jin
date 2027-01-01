import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { randomBytes } from 'node:crypto';
import { query } from './db.js';
import { verifyPassword, hashPassword, hashToken } from './password.js';

const dummy = hashPassword('unused');

export async function login(email, password) {
  const [u] = await query('select * from users where email=$1 and active', [email.trim().toLowerCase()]);
  const ok = verifyPassword(password, u?.password_hash ?? dummy);
  if (!u || u.locked_until > new Date()) return false;
  if (!ok) {
    await query(`update users set failed_logins = failed_logins + 1,
      locked_until = case when failed_logins >= 4 then now() + interval '15 minutes' end where id=$1`, [u.id]);
    return false;
  }
  const token = randomBytes(32).toString('hex');
  await query('update users set failed_logins=0, locked_until=null where id=$1', [u.id]);
  await query(`insert into sessions values ($1,$2,now() + interval '12 hours')`, [hashToken(token), u.id]);
  await query(`insert into audit_logs(user_id,action) values ($1,'login')`, [u.id]);
  (await cookies()).set('session', token, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 43200 });
  return true;
}
export async function requireUser() {
  const token = (await cookies()).get('session')?.value;
  const [u] = token ? await query(`select u.id,u.name,u.role from sessions s join users u on u.id=s.user_id
    where s.token_hash=$1 and s.expires_at>now() and u.active`, [hashToken(token)]) : [];
  if (!u) redirect('/login');
  return u;
}
export async function logout() {
  const jar = await cookies();
  const token = jar.get('session')?.value;
  if (token) await query('delete from sessions where token_hash=$1', [hashToken(token)]);
  jar.delete('session');
}
