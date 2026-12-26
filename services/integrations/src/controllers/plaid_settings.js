async function validate(doc, frappe) {
  doc.enable_automatic_link = doc.enable_automatic_link ?? 0;
}
export default { validate };
