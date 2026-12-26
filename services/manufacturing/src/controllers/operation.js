// Port of operation.py: name, workstation default, time sanity.
function autoname(doc) { doc.name = doc.name || undefined; }
async function validate(doc, frappe) {
  if (!doc.workstation) frappe.throw('Workstation is required');
  doc.total_operation_time = doc.total_operation_time ?? 0;
  if (doc.total_operation_time < 0) frappe.throw('Operation time cannot be negative');
}
export default { autoname, validate };
