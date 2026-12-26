// Port of cost_center_allocation.py: percentages total 100%, valid period.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (doc.valid_from && doc.upto_date &&
      new Date(doc.upto_date) < new Date(doc.valid_from)) {
    frappe.throw('Upto Date cannot be before Valid From');
  }
  const total = (doc.allocation_percentages || []).reduce(
    (s, r) => s + flt(r.percentage), 0);
  if (Math.abs(total - 100) > 0.001) {
    frappe.throw(`Allocation percentages must total 100% (got ${total}%)`);
  }
}

async function onSubmit(doc, frappe) {
  // store as the active allocation for its main cost center
  doc.status = 'Active';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
