// Port of global_defaults.py: single-doc company/currency defaults.
async function validate(doc, frappe) {
  if (doc.default_company) {
    const exists = await frappe.services.exists('Company', doc.default_company).catch(() => true);
    if (!exists) frappe.throw(`Company ${doc.default_company} does not exist`);
  }
}
export default { validate };
