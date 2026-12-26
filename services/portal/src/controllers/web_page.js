// Port of web_page.py: route slug, meta, published.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  if (!doc.route) {
    doc.route = doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  doc.published = doc.published ?? 0;
  doc.content_type = doc.content_type || 'Rich Text';
}
export default { validate };
