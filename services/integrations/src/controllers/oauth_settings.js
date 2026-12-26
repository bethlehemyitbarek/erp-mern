// OAuth single settings.
async function validate(doc, frappe) {
  doc.skip_authorization = doc.skip_authorization ?? 0;
}
export default { validate };
