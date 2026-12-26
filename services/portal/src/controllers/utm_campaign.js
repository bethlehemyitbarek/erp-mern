function autoname(doc) { doc.name = doc.name || doc.value; }
async function validate(doc, frappe) {
  doc.campaign_description = doc.campaign_description || '';
}
export default { autoname, validate };
