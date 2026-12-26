// Port of tax_withholding_group.py core.
async function validate(doc, frappe) {
  if (!doc.tax_withholding_group_name) {
    frappe.throw('Group name is mandatory');
  }
}
export default { validate };
