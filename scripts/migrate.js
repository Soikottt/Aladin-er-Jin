import { readdirSync, readFileSync } from 'node:fs';
import { pool } from '../lib/db.js';
const c = await pool.connect();
await c.query('create table if not exists migrations (name text primary key)');
for (const f of readdirSync('db').sort()) {
  if ((await c.query('select 1 from migrations where name=$1', [f])).rowCount) continue;
  await c.query('begin');
  await c.query(readFileSync(`db/${f}`, 'utf8'));
  await c.query('insert into migrations values ($1)', [f]);
  await c.query('commit');
  console.log('applied', f);
}
c.release(); await pool.end();
