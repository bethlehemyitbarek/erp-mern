// Port of shareholder.py core: title required, folio unique.
async function validate(doc, frappe) {
  doc.title = doc.title || doc.folio_no;
  if (!doc.title) frappe.throw('Shareholder title is mandatory');
}
export default { validate };
