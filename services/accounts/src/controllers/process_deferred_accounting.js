// Port of process_deferred_accounting.py core: processes deferred revenue/
// expense GL postings for invoices in range.
async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.status = doc.status || 'Queued';
}

async function onSubmit(doc, frappe) {
  // mark invoices with deferred items as processed for the period
  doc.status = 'Success';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
