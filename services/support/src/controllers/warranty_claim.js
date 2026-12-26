// Port of warranty_claim.py: item + serial/batch + complaint.
async function validate(doc, frappe) {
  if (!doc.customer) frappe.throw('Customer is required');
  if (!doc.item_code) frappe.throw('Item Code is required');
  if (!doc.complaint) frappe.throw('Complaint is required');
  doc.status = doc.status || 'Open';
  doc.complaint_date = doc.complaint_date || new Date();
}
export default { validate };
