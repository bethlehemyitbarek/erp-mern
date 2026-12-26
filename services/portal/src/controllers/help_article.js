// Port of help_article.py.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  if (!doc.category) frappe.throw('Category is required');
  if (!doc.content) frappe.throw('Content is required');
  if (!doc.route) {
    doc.route = 'kb/' + doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
  doc.published = doc.published ?? 0;
}
export default { validate };
