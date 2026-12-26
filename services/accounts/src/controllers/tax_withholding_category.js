// Port of tax_withholding_category.py core: rate rows valid, single threshold.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  for (const r of doc.rates || []) {
    if (r.from_date && r.to_date &&
        new Date(r.to_date) < new Date(r.from_date)) {
      frappe.throw('To Date cannot be before From Date in withholding rates');
    }
    r.tax_withholding_rate = flt(r.tax_withholding_rate);
    r.single_threshold = flt(r.single_threshold);
    r.cumulative_threshold = flt(r.cumulative_threshold);
  }
  doc.category_name = doc.category_name || doc.name;
}

export default { validate };
