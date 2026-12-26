// Port of maintenance_schedule.py: periodic schedule per item.
async function validate(doc, frappe) {
  if (!doc.customer) frappe.throw('Customer is required');
  const items = doc.items || [];
  if (!items.length) frappe.throw('Maintenance Schedule requires items');
  for (const it of items) {
    if (!it.item_code) frappe.throw('Row missing item_code');
    if (!it.start_date || !it.end_date) frappe.throw('Schedule rows need start/end date');
    if (new Date(it.end_date) < new Date(it.start_date)) {
      frappe.throw(`End before start for ${it.item_code}`);
    }
    it.periodicity = it.periodicity || 'Monthly';
  }
  doc.transaction_date = doc.transaction_date || new Date();
}
function onSubmit(doc) { doc.status = 'Submitted'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
