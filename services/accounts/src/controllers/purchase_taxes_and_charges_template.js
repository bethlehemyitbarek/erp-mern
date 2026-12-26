// Port of purchase_taxes_and_charges_template.py core.
async function autoname(doc, frappe) {
  doc.name = doc.title;
}

async function validate(doc, frappe) {
  doc.title = doc.title || doc.name;
  doc.disabled = doc.disabled ?? 0;
  for (const t of doc.taxes || []) {
    if (!t.account_head) frappe.throw('Account Head required in tax rows');
  }
}

export default { autoname, validate };
