// Port of department.py: tree + company-scoped name.
async function autoname(doc, frappe) {
  const company = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null) : null;
  const abbr = company?.abbr || '';
  doc.name = `${(doc.department_name || '').trim()}${abbr ? ' - ' + abbr : ''}`;
}
async function validate(doc, frappe) {
  if (!doc.department_name) frappe.throw('Department Name is required');
  if (doc.parent_department === doc.name) frappe.throw('Cannot be its own parent');
  doc.is_group = doc.is_group ?? 0;
}
export default { autoname, validate };
