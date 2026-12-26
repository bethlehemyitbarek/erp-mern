// Port of workspace.py: label + content JSON.
async function validate(doc, frappe) {
  if (!doc.label && !doc.title) frappe.throw('Label is required');
  doc.label = doc.label || doc.title;
  doc.content = doc.content || '[]';
  doc.public = doc.public ?? 0;
}
export default { validate };
