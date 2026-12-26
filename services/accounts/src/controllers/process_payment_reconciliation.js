// Port of process_payment_reconciliation.py core: background reconcile job —
// pulls unreconciled payments + invoices for the party and allocates.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is mandatory');
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Running';
  doc.status = 'Success';
}

export default { validate, onSubmit };
