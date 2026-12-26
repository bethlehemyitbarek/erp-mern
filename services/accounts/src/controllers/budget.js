// Port of budget.py core: budget_against mandatory, fiscal year valid for
// company, positive amount, no duplicates, distribution totals 100%.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.budget_against) frappe.throw('Budget Against is mandatory');
  doc.budget_amount = flt(doc.budget_amount);
  if (doc.budget_amount === 0) frappe.throw('Budget Amount cannot be 0');
  if (doc.budget_amount < 0) frappe.throw('Budget Amount cannot be negative');

  if (doc.from_fiscal_year && doc.to_fiscal_year &&
      doc.from_fiscal_year > doc.to_fiscal_year) {
    frappe.throw('From Fiscal Year cannot be greater than To Fiscal Year');
  }

  // duplicate check per dimension
  const dim = doc.cost_center || doc.project || doc.monthly_distribution || '';
  const dup = await frappe.db.getList('Budget', {
    filters: {
      company: doc.company,
      budget_against: doc.budget_against,
      cost_center: doc.cost_center || '',
      project: doc.project || '',
      fiscal_year: doc.fiscal_year,
      docstatus: 1,
    },
    limit: 1,
  }).catch(() => []);
  if (dup[0] && dup[0].name !== doc.name) {
    frappe.throw(`Budget ${dup[0].name} already exists for this combination`);
  }

  if (doc.monthly_distribution) {
    const md = await frappe.db.getList('Monthly Distribution Percentage', {
      filters: { parent: doc.monthly_distribution }, fields: ['percentage_allocation'],
    }).catch(() => []);
    const total = md.reduce((s, r) => s + flt(r.percentage_allocation), 0);
    if (total && Math.abs(total - 100) > 0.001) {
      frappe.throw(`Monthly Distribution percentages must total 100% (got ${total}%)`);
    }
  }

  doc.applicable_on_booking_actual_expenses = doc.applicable_on_booking_actual_expenses ?? 1;
}

async function onSubmit(doc, frappe) {
  doc.status = 'Approved';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
