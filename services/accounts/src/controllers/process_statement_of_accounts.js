// Port of process_statement_of_accounts.py core: batch SOA generation params.
async function validate(doc, frappe) {
  if (doc.from_date && doc.to_date &&
      new Date(doc.to_date) < new Date(doc.from_date)) {
    frappe.throw('To Date cannot be before From Date');
  }
  doc.status = doc.status || 'Queued';
}
export default { validate };
