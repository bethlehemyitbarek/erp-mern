// Port of calendar_view.py.
async function validate(doc, frappe) {
  if (!doc.reference_doctype) frappe.throw('Reference DocType is required');
  if (!doc.start_date_field || !doc.end_date_field) {
    frappe.throw('Start and End date fields are required');
  }
}
export default { validate };
