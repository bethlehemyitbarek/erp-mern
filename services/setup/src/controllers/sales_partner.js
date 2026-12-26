// Port of sales_partner.py: partner defaults + commission.
async function validate(doc, frappe) {
  if (!doc.partner_name) frappe.throw('Partner Name is required');
  doc.commission_rate = doc.commission_rate ?? 0;
  if (doc.commission_rate < 0 || doc.commission_rate > 100) {
    frappe.throw('Commission rate must be between 0 and 100');
  }
  doc.partner_type = doc.partner_type || 'Channel Partner';
}
export default { validate };
