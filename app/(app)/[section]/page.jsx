import { notFound } from 'next/navigation';
import { requireUser } from '../../../lib/auth.js';
import { sections } from '../../../lib/nav.js';
export default async function Section({ params }) {
  await requireUser();
  const { section } = await params;
  const found = sections.find((s) => s.slug === section);
  if (!found) notFound();
  return <><h1>{found.label}</h1><p>Not built yet. See docs/DEVELOPMENT_ROADMAP.md.</p></>;
}
