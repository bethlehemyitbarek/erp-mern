// Port of page.py: name = page_name, module required.
function autoname(doc) { doc.name = doc.page_name; }
async function validate(doc, frappe) {
  if (!doc.module) frappe.msgprint('Page without module');
}
export default { autoname, validate };
