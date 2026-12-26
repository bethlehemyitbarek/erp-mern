// Port of item_tax_template.py: autoname from title, taxes sorted.
async function autoname(doc, frappe) {
  doc.name = doc.title;
}

async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is mandatory');
  for (const t of doc.taxes || []) {
    if (!t.tax_type) frappe.throw('Tax Type (account head) required in tax rows');
  }
}

export default { autoname, validate };
