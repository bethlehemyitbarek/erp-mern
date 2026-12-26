// Port of payroll_entry.py: period + employees → generates salary slips.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
  if (!doc.start_date || !doc.end_date) frappe.throw('Start/End Date required');
  if (new Date(doc.end_date) < new Date(doc.start_date)) frappe.throw('End before Start');
  doc.posting_date = doc.posting_date || new Date();
}
async function onSubmit(doc, frappe) {
  // mirror real behaviour: create salary slips for each employee
  let created = 0;
  for (const e of doc.employees || []) {
    const ok = await frappe.db.insert('Salary Slip', {
      employee: e.employee, company: doc.company,
      start_date: doc.start_date, end_date: doc.end_date,
      posting_date: doc.posting_date, payroll_entry: doc.name,
      currency: doc.currency, exchange_rate: doc.exchange_rate || 1,
    }).then(() => true).catch(() => false);
    if (ok) created++;
  }
  doc.status = 'Submitted';
  frappe.msgprint(`Created ${created} salary slip(s)`);
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
