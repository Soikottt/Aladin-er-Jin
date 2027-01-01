import Link from 'next/link';
import { redirect } from 'next/navigation';
import { requireUser, logout } from '../../lib/auth.js';
import { sections } from '../../lib/nav.js';
export default async function Shell({ children }) {
  const user = await requireUser();
  async function signOut() { 'use server'; await logout(); redirect('/login'); }
  return (
    <div className="shell">
      <nav>
        <strong>DOPPCALL</strong>
        {sections.map((s) => <Link key={s.slug} href={`/${s.slug}`}>{s.label}</Link>)}
        <form action={signOut}><span>{user.name} ({user.role.replace('_', ' ')})</span><button>Sign out</button></form>
      </nav>
      <main>{children}</main>
    </div>
  );
}
