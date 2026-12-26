// Port of terms_and_conditions.py: title required, template flag.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  if (doc.buying && doc.selling) frappe.msgprint('Template applies to both buying and selling');
}
export default { validate };
