async function validate(doc, frappe) {
  doc.enabled = doc.enabled ?? 0;
}
export default { validate };
