// Port: name = incoterm, code sanity.
function autoname(doc) { doc.name = doc.incoterm || doc.code; }
async function validate(doc, frappe) {
  if (!(doc.incoterm || doc.code)) frappe.throw('Incoterm is required');
}
export default { autoname, validate };
