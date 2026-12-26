// Port of help_category.py.
async function validate(doc, frappe) {
  if (!doc.category_name) frappe.throw('Category Name is required');
  if (!doc.route) {
    doc.route = 'kb/' + doc.category_name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
export default { validate };
