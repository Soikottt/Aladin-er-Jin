import { pool, query } from '../lib/db.js';
import { hashPassword } from '../lib/password.js';
const { ADMIN_EMAIL: email, ADMIN_PASSWORD: pw } = process.env;
if (!email || !pw || pw.length < 12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (12+ characters)');
await query(`insert into users(email,name,password_hash,role) values ($1,'Administrator',$2,'super_admin')`, [email.toLowerCase(), hashPassword(pw)]);
await pool.end();
console.log('Super Admin created');
