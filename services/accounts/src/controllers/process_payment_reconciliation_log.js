async function validate(doc, frappe) {
  doc.status = doc.status || 'Running';
}
export default { validate };
