async function validate(doc, frappe) {
  doc.message_id = doc.message_id || doc.name;
}
export default { validate };
