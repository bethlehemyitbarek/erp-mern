// Port of asset_maintenance.py: tasks per asset.
async function validate(doc, frappe) {
  if (!doc.asset_name) frappe.throw('Asset Name is required');
  for (const t of doc.asset_maintenance_tasks || []) {
    if (!t.maintenance_task) frappe.throw('Task rows need maintenance_task');
    if (t.start_date && t.next_due_date && new Date(t.next_due_date) < new Date(t.start_date)) {
      frappe.throw('Next due before start');
    }
  }
  doc.maintenance_status = doc.maintenance_status || 'Planned';
}
export default { validate };
