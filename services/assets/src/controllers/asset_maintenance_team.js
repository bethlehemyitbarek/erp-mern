// Port of asset_maintenance_team.py.
async function validate(doc, frappe) {
  if (!doc.maintenance_team_name) frappe.throw('Team name is required');
  if (!(doc.maintenance_team_members || []).length) frappe.throw('Team needs members');
}
export default { validate };
