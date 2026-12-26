// Port of contract.py: parties, term window, fulfilment status.
async function validate(doc, frappe) {
  if (!doc.party_type || !doc.party_name) frappe.throw('Party Type + Name required');
  if (doc.start_date && doc.end_date && new Date(doc.end_date) < new Date(doc.start_date)) {
    frappe.throw('End Date before Start Date');
  }
  doc.status = doc.status || 'Unsigned';
  doc.fulfilment_status = doc.fulfilment_status || 'N/A';
}
function onSubmit(doc) { doc.status = doc.is_signed ? 'Active' : 'Unsigned'; }
export default { validate, onSubmit };
