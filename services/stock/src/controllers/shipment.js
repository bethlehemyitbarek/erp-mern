// Port of shipment.py core: addresses/contacts pulled, parcel weight rollup,
// status tracking.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.pickup_date = doc.pickup_date || new Date();
  doc.service_provider = doc.service_provider || '';
  doc.total_weight = flt(
    (doc.shipment_parcel || []).reduce((s, p) => s + flt(p.weight), 0));
  doc.status = doc.status || 'Draft';
  for (const d of doc.shipment_delivery_note || []) {
    if (!d.delivery_note) frappe.throw('Delivery Note required in shipment rows');
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'Submitted';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
