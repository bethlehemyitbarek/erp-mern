// Port of request_for_quotation.py: suppliers + items, status, message stub.
async function validate(doc, frappe) {
  if (!(doc.suppliers || []).length) frappe.throw('At least one Supplier is required');
  if (!(doc.items || []).length) frappe.throw('At least one Item is required');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
  for (const s of doc.suppliers) {
    if (!s.supplier) frappe.throw('Supplier row missing supplier');
    if (!s.email_id) {
      s.email_id = await frappe.services
        .getValue('Supplier', s.supplier, 'email_id').catch(() => null);
    }
  }
}
async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
  doc.message_to_supplier = doc.message_to_supplier || '';
  frappe.msgprint(`RFQ sent to ${doc.suppliers.length} supplier(s)`);
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
