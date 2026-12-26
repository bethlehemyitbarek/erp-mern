// Port of sales_person.py: nested-set tree + employee link.
async function validate(doc, frappe) {
  doc.sales_person_name = (doc.sales_person_name || '').trim();
  if (doc.parent_sales_person === doc.name) frappe.throw('Cannot be its own parent');
  if (doc.employee) {
    doc.enabled = doc.enabled ?? 1;
  }
  doc.is_group = doc.is_group ?? 0;
}
export default { validate };
