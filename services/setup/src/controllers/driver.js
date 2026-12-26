// Port of driver.py: name = full_name, license validity.
async function autoname(doc) {
  doc.name = doc.full_name;
}
async function validate(doc, frappe) {
  if (!doc.full_name) frappe.throw('Full Name is required');
  if (doc.license_number && doc.expiry_date && new Date(doc.expiry_date) < new Date()) {
    frappe.msgprint('Driving license has expired');
  }
}
export default { autoname, validate };
