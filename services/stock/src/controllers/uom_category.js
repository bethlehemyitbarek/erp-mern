// Port of uom_category.py core.
async function autoname(doc, frappe) {
  doc.name = doc.category_name;
}
async function validate(doc, frappe) {
  if (!doc.category_name) frappe.throw('Category Name is mandatory');
}
export default { autoname, validate };
