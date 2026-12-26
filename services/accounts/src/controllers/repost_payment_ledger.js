// Port of repost_payment_ledger.py core.
async function validate(doc, frappe) {
  if (!(doc.repost_vouchers || []).length && !doc.company) {
    frappe.throw('Specify vouchers or a company to repost');
  }
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  doc.status = 'In Progress';
}

export default { validate, onSubmit };
