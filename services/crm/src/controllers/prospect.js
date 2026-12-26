// Port of prospect.py: name + company data + status.
async function validate(doc, frappe) {
  if (!doc.company_name) frappe.throw('Company Name is required');
  doc.customer_group = doc.customer_group || 'Individual';
  doc.status = doc.status || 'Open';
}
export default { validate };
