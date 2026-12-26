// Port of repost_accounting_ledger.py core: queues GL/SLE reposting per
// voucher rows.
async function validate(doc, frappe) {
  if (!(doc.repost_vouchers || []).length && !doc.company) {
    frappe.throw('Specify vouchers or a company to repost');
  }
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  // repost = replay SLE-driven GL per voucher (simplified marker)
  for (const row of doc.repost_vouchers || []) {
    row.status = 'Queued';
  }
  doc.status = 'In Progress';
}

export default { validate, onSubmit };
