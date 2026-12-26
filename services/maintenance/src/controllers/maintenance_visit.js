// Port of maintenance_visit.py: visit + person + completion status.
async function validate(doc, frappe) {
  if (!doc.customer) frappe.throw('Customer is required');
  if (!(doc.purposes || []).length && !doc.item_code) {
    frappe.throw('Maintenance Visit needs purposes/items');
  }
  for (const p of doc.purposes || []) {
    if (!p.item_code) frappe.throw('Purpose row missing item_code');
    if (!p.work_done && !p.description) {
      frappe.msgprint(`Row ${p.idx || ''}: no work description`);
    }
  }
  doc.mntc_date = doc.mntc_date || new Date();
  doc.completion_status = doc.completion_status || 'Pending';
}
function onSubmit(doc) { doc.completion_status = doc.completion_status === 'Pending' ? 'Partially Completed' : doc.completion_status; }
function onCancel(doc) { doc.completion_status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
