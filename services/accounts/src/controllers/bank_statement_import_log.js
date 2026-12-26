async function validate(doc, frappe) {
  doc.status = doc.status || 'Success';
}
export default { validate };
