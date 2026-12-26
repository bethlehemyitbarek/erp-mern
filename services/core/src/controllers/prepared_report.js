// Port of prepared_report.py: captures report results async (here: run).
async function validate(doc, frappe) {
  if (!doc.report_name) frappe.throw('Report Name is required');
  doc.status = doc.status || 'Queued';
}
async function onUpdate(doc, frappe) {
  if (doc.status !== 'Queued') return;
  const report = await frappe.db.getDoc('Report', doc.report_name).catch(() => null);
  if (!report) { doc.status = 'Failed'; return; }
  const rows = await frappe.services.getList(report.ref_doctype, { limit: 500 }).catch(() => []);
  doc.data = JSON.stringify(rows);
  doc.status = 'Completed';
  doc.report_end_time = new Date();
}
export default { validate, onUpdate };
