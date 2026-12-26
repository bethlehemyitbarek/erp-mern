async function validate(doc, frappe) {
  for (const i of doc.settings_dropdown || []) {
    if (!i.item_label) frappe.throw('Navbar rows need item_label');
  }
}
export default { validate };
