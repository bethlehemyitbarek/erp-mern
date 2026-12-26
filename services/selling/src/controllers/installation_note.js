// Port of installation_note.py: items from Delivery Note, inst_date rules.
async function validate(doc, frappe) {
  doc.inst_date = doc.inst_date || new Date();
  doc.inst_time = doc.inst_time || '';
  if (doc.customer && !doc.customer_name) {
    doc.customer_name = await frappe.services
      .getValue('Customer', doc.customer, 'customer_name').catch(() => null);
  }
  const items = doc.items || [];
  if (!items.length) frappe.throw('Installation Note requires items');
  for (const it of items) {
    if (!it.prevdoc_docname && !it.item_code) {
      frappe.throw('Each row needs an item or a source document');
    }
  }
}
function onSubmit(doc) { doc.status = 'Submitted'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
