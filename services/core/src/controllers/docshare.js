// Port of docshare.py: share a doc with a user + perm flags.
async function validate(doc, frappe) {
  if (!doc.share_doctype || !doc.share_name) frappe.throw('share_doctype + share_name required');
  if (!doc.user) frappe.throw('user is required');
  doc.read = doc.read ?? 1;
  if (doc.user === doc.owner) frappe.throw('Cannot share with the owner');
}
function autoname(doc) {
  doc.name = `${doc.share_doctype}-${doc.share_name}-${doc.user}`;
}
export default { autoname, validate };
