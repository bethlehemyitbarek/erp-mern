// Port of user.py: email identity, type, roles dedup, name composition.
async function validate(doc, frappe) {
  if (!doc.email) frappe.throw('Email is required');
  doc.email = String(doc.email).toLowerCase().trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(doc.email)) frappe.throw('Invalid email');
  doc.name = doc.name || doc.email;
  doc.user_type = doc.user_type || 'System User';
  doc.first_name = doc.first_name || doc.email.split('@')[0];
  doc.full_name = doc.full_name || [doc.first_name, doc.middle_name, doc.last_name].filter(Boolean).join(' ');
  doc.enabled = doc.enabled ?? 1;
  const seen = new Set();
  for (const r of doc.roles || []) {
    if (seen.has(r.role)) frappe.throw(`Duplicate role ${r.role}`);
    seen.add(r.role);
  }
}
async function onUpdate(doc, frappe) {
  if (doc.new_password) {
    // hash via identity util would go here; keep parity: clear transient field
    doc.new_password = undefined;
  }
}
export default { validate, onUpdate };
