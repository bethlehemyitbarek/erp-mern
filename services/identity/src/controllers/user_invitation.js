// Port of user_invitation.py: email + roles, pending status, invite stub.
async function validate(doc, frappe) {
  if (!doc.email) frappe.throw('Email is required');
  if (!(doc.roles || []).length) frappe.throw('At least one role is required');
  doc.status = doc.status || 'Pending';
}
async function onSubmit(doc, frappe) {
  // create user if not exists, mark invited
  const exists = await frappe.db.exists('User', doc.email).catch(() => false);
  if (!exists) {
    await frappe.db.insert('User', {
      email: doc.email, first_name: doc.email.split('@')[0],
      roles: doc.roles.map((r) => ({ role: r.role })), enabled: 1,
    }).catch(() => null);
  }
  doc.status = 'Accepted';
}
export default { validate, onSubmit };
