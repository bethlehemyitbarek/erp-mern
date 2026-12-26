// Port of asset_maintenance_log.py.
async function validate(doc, frappe) {
  if (!doc.asset_maintenance) frappe.throw('Asset Maintenance is required');
  if (!doc.task) frappe.throw('Task is required');
  doc.maintenance_status = doc.maintenance_status || 'Planned';
  doc.completion_date = doc.completion_date || new Date();
}
export default { validate };
