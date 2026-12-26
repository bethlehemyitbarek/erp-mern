// Port of note.py: title + public flag.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  doc.public = doc.public ?? 0;
}
export default { validate };
