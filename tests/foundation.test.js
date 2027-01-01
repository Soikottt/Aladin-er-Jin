import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PGlite } from '@electric-sql/pglite';
import { hashPassword, verifyPassword } from '../lib/password.js';

test('password hashing', () => {
  const h = hashPassword('demo-password-123');
  assert.ok(verifyPassword('demo-password-123', h));
  assert.ok(!verifyPassword('wrong', h));
});
test('migration: unique website ID and append-only audit log', async () => {
  const db = new PGlite();
  await db.exec(readFileSync('db/001_foundation.sql', 'utf8'));
  const add = `insert into publisher_profiles(website_publisher_id,company_name) values ('DEMO-1','Demo Co')`;
  await db.exec(add);
  await assert.rejects(db.exec(add));
  await db.exec(`insert into audit_logs(action) values ('demo')`);
  await assert.rejects(db.exec(`update audit_logs set action='x'`), /append-only/);
  await assert.rejects(db.exec('delete from audit_logs'), /append-only/);
});
