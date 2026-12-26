// Port of tax_category.py: name = title.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is mandatory');
}

export default { validate };
