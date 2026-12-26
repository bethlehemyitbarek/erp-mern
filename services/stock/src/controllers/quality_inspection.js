// Port of quality_inspection.py core: readings pass/fail rollup → status.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.sample_size = flt(doc.sample_size);
  doc.inspected_by = doc.inspected_by || frappe.user;
  let allPass = true;
  for (const r of doc.readings || []) {
    if (r.min_value != null && flt(r.reading_value) < flt(r.min_value)) allPass = false;
    if (r.max_value != null && flt(r.reading_value) > flt(r.max_value)) allPass = false;
    if (r.status === 'Rejected') allPass = false;
    r.status = r.status || 'Accepted';
  }
  if ((doc.readings || []).length) {
    doc.status = allPass ? 'Accepted' : 'Rejected';
  }
}

export default { validate };
