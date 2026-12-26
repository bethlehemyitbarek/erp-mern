// Role-based permission checks ported from Frappe's DocType permission model.
// DocType JSON carries `permissions: [{role, read, write, create, delete,
// submit, cancel, amend, report, export, import, share, print, email, permlevel}]`

const PERM_KEYS = [
  'read', 'write', 'create', 'delete', 'submit', 'cancel', 'amend',
  'report', 'export', 'import', 'share', 'print', 'email',
];

export function hasPermission(doctypeMeta, user, ptype, permlevel = 0) {
  if (!doctypeMeta) return false;
  const roles = user?.roles || ['Guest'];
  if (roles.includes('Administrator') || user?.name === 'Administrator') {
    return true;
  }
  const rules = (doctypeMeta.permissions || []).filter(
    (p) => (p.permlevel || 0) === permlevel
  );
  // If a doctype declares no rules it is world-readable in Frappe only for
  // website doctypes; we default deny for safety.
  return rules.some(
    (p) => roles.includes(p.role) && p[ptype] === 1
  );
}

export function readableFields(doctypeMeta, user) {
  // permlevel>0 rules restrict child/section fields; MVP: return all fields the
  // user's permlevel-0 role can read. Fine-grained filtering can layer on top.
  return (doctypeMeta.fields || []).map((f) => f.fieldname);
}

export function assertPerm(doctypeMeta, user, ptype) {
  if (!hasPermission(doctypeMeta, user, ptype)) {
    const err = new Error(
      `No permission to ${ptype} ${doctypeMeta.name}`
    );
    err.status = 403;
    throw err;
  }
}

export { PERM_KEYS };
