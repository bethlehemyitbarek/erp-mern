// Port of scheduled_job_type.py: method + frequency sanity.
async function validate(doc, frappe) {
  if (!doc.method) frappe.throw('Method is required');
  doc.frequency = doc.frequency || 'All';
  doc.stopped = doc.stopped ?? 0;
}
export default { validate };
