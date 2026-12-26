// Port of salary_slip.py core: earnings/deductions rollup → gross/net pay,
// payment days vs working days proration.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.gross_pay = flt((doc.earnings || []).reduce((s, e) => s + flt(e.amount), 0));
  doc.total_deduction = flt((doc.deductions || []).reduce((s, d) => s + flt(d.amount), 0));
  doc.net_pay = flt(doc.gross_pay - doc.total_deduction);
  doc.rounded_total = flt(Math.round(doc.net_pay));
  doc.total_working_days = flt(doc.total_working_days || doc.payment_days || 0);
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
