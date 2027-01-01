import test from 'node:test';
import assert from 'node:assert/strict';
import { roles, canManageUsers } from '../lib/permissions.js';
test('only super admin manages users', () => {
  assert.deepEqual(roles.filter((role) => canManageUsers({ role })), ['super_admin']);
  assert.ok(!canManageUsers(undefined));
});
