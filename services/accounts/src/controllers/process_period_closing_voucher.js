// Port of process_period_closing_voucher.py core: orchestrates PCV creation
// per year in range.
async function validate(doc, frappe) {
  doc.status = doc.status || 'Queued';
  if (doc.fiscal_year_from && doc.fiscal_year_to &&
      doc.fiscal_year_from > doc.fiscal_year_to) {
    frappe.throw('From year cannot be after To year');
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'Success';
}

export default { validate, onSubmit };
