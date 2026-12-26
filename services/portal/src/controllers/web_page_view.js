// Analytics row.
async function validate(doc, frappe) {
  doc.path = doc.path || '/';
  doc.is_unique = doc.is_unique ?? 0;
}
export default { validate };
