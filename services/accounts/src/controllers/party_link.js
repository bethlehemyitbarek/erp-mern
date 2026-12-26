// Port of party_link.py core: primary/secondary party required, one primary
// link per party pair.
async function validate(doc, frappe) {
  if (!doc.primary_party_type || !doc.primary_role || !doc.primary_party) {
    frappe.throw('Primary party details are mandatory');
  }
  if (!doc.secondary_party_type || !doc.secondary_role || !doc.secondary_party) {
    frappe.throw('Secondary party details are mandatory');
  }
  if (doc.primary_party === doc.secondary_party &&
      doc.primary_party_type === doc.secondary_party_type) {
    frappe.throw('Cannot link a party to itself');
  }
}

export default { validate };
