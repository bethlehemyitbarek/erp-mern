async function validate(doc, frappe) {
  doc.transaction_type = doc.transaction_type || '';
}
export default { validate };
