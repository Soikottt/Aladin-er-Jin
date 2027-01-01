import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { prepare, save } from '../lib/importer.js';

const head = 'Slug,Email,Company,Name,Manager,Status\n';
test('re-import updates, keeps internal status, records manager change', async () => {
  const db = new PGlite();
  for (const f of ['001_foundation', '002_publishers']) await db.exec(readFileSync(`db/${f}.sql`, 'utf8'));
  const client = { query: (s, p) => db.query(s, p) };
  await save(client, prepare(head + 'demo-1,a@example.com,"Demo, Co",A,Manager One,active\n').rows, null);
  await db.exec(`update publisher_profiles set status='testing'`);
  await save(client, prepare(head + 'demo-1,a@example.com,Demo Co,A,Manager Two,active\n').rows, null);
  const p = (await db.query('select company_name,status,website_manager from publisher_profiles')).rows;
  assert.deepEqual(p, [{ company_name: 'Demo Co', status: 'testing', website_manager: 'Manager Two' }]);
  assert.equal((await db.query('select * from publisher_manager_history')).rows.length, 1);
});
test('repeated and empty slugs are reported', () => {
  const r = prepare(head + 'x,,,,,\nx,,,,,\n,a@example.com,,,,\n');
  assert.equal(r.rows.length, 1);
  assert.equal(r.errors.length, 2);
});
