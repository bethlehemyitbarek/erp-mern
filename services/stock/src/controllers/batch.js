// Port of batch.py core: name per naming (batch_id or item+date), expiry.
async function autoname(doc, frappe) {
  doc.name = doc.batch_id || doc.name;
}

async function validate(doc, frappe) {
  if (!doc.item) frappe.throw('Batch requires an Item');
  doc.disabled = doc.disabled ?? 0;
  doc.batch_qty = doc.batch_qty ?? 0;
  if (doc.expiry_date && doc.manufacturing_date &&
      new Date(doc.expiry_date) < new Date(doc.manufacturing_date)) {
    frappe.throw('Expiry Date cannot be before Manufacturing Date');
  }
}

export default { autoname, validate };
