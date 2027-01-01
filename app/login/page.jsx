import { redirect } from 'next/navigation';
import { login } from '../../lib/auth.js';
export default async function Login({ searchParams }) {
  const { failed } = await searchParams;
  async function submit(form) {
    'use server';
    const ok = await login(String(form.get('email')), String(form.get('password')));
    redirect(ok ? '/dashboard' : '/login?failed=1');
  }
  return (
    <main className="login">
      <form action={submit}>
        <h1>DOPPCALL Publisher Hub</h1>
        <label>Email<input name="email" type="email" required autoComplete="username" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {failed && <p role="alert">Sign-in failed. Check your details. After 5 wrong attempts, wait 15 minutes.</p>}
        <button>Sign in</button>
      </form>
    </main>
  );
}
