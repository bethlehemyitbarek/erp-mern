// Port of asset_movement.py: asset + from/to location or employee.
async function validate(doc, frappe) {
  if (!(doc.assets || []).length) frappe.throw('Asset Movement requires assets');
  if (!doc.purpose) frappe.throw('Purpose is required');
  for (const a of doc.assets) {
    if (!a.asset) frappe.throw('Row missing asset');
    if (doc.purpose === 'Transfer' && !a.target_location) {
      frappe.throw(`Target location required for ${a.asset}`);
    }
  }
  doc.transaction_date = doc.transaction_date || new Date();
}
export default { validate };
