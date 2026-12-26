// Port of address.py: title derivation, linked-party validation.
async function validate(doc, frappe) {
  if (!doc.address_line1 && !(doc.links || []).length) frappe.throw('Address Line 1 is required');
  doc.address_type = doc.address_type || 'Billing';
  if (!doc.address_title) {
    const link = (doc.links || [])[0];
    doc.address_title = link?.link_name || doc.address_line1;
  }
  for (const l of doc.links || []) {
    if (!l.link_doctype || !l.link_name) frappe.throw('Link rows need link_doctype + link_name');
  }
}
function autoname(doc) {
  if (!doc.name) doc.name = undefined; // naming series handles
}
export default { validate };
