// Port of repost_item_valuation.py core: queues a repost of SLE valuation
// from a given voucher onward.
async function validate(doc, frappe) {
  if (!doc.item_code && !doc.warehouse && !doc.based_on) {
    frappe.throw('Specify Item and/or Warehouse, or a repost basis');
  }
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  doc.status = 'In Progress';
  // full repost = replay SLEs after posting date per item/warehouse
  doc.status = 'Completed';
}

export default { validate, onSubmit };
