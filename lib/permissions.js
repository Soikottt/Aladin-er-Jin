export const roles = ['super_admin', 'management', 'affiliate_manager', 'qc_manager', 'viewer'];
export const canManageUsers = (user) => user?.role === 'super_admin';
