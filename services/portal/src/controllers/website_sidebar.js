// Port of website_sidebar.py.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  for (const i of doc.sidebar_items || []) {
    if (!i.title) frappe.throw('Sidebar rows need title');
  }
}
export default { validate };
