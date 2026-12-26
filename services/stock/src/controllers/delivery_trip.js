// Port of delivery_trip.py core: stops → distance/duration rollup, status.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.date = doc.date || new Date();
  doc.driver = doc.driver;
  for (const stop of doc.delivery_stops || []) {
    if (!stop.delivery_note) frappe.throw('Each stop needs a Delivery Note');
    stop.grand_total = flt(stop.grand_total);
  }
  doc.total_distance = flt(
    (doc.delivery_stops || []).reduce((s, st) => s + flt(st.distance), 0));
  doc.status = 'Draft';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Scheduled';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
