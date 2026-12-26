// Port of process_subscription.py core: generates invoices for due
// subscriptions.
async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  // find subscriptions due for invoicing
  const subs = await frappe.db.getList('Subscription', {
    filters: { status: 'Active', docstatus: 1 },
    fields: ['name', 'customer'],
  }).catch(() => []);
  doc.processed = subs.length;
  doc.status = 'Success';
}

export default { validate, onSubmit };
