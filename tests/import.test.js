import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { prepare, save, countSharedEmails } from '../lib/importer.js';

const head = 'Slug,Email,Created At,Company,Name,Manager,Status\n';
const row = (manager, time = '2026-01-01') => `same,a@example.com,${time},Demo,A,${manager},active\n`;
test('all rows import, re-import adds nothing, manager change is recorded', async () => {
  const db = new PGlite();
  for (const f of ['001_foundation', '002_publishers', '003_match_key']) await db.exec(readFileSync(`db/${f}.sql`, 'utf8'));
  const client = { query: (s, p) => db.query(s, p) };
  const first = prepare(head + row('One') + row('One') + row('One', '2026-02-02')).rows;
  assert.equal(first.length, 3);
  assert.equal(countSharedEmails(first), 3);
  await save(client, first, null);
  await db.exec(`update publisher_profiles set status='testing'`);
  await save(client, prepare(head + row('Two') + row('One') + row('One', '2026-02-02')).rows, null);
  const p = (await db.query('select status from publisher_profiles')).rows;
  assert.equal(p.length, 3);
  assert.ok(p.every((x) => x.status === 'testing'));
  assert.equal((await db.query('select * from publisher_manager_history')).rows.length, 1);
});
