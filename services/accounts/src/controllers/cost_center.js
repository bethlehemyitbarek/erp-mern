// Port of cost_center.py: autoname "name - abbr", parent rules, company lock.
async function autoname(doc, frappe) {
  const company = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  const abbr = company?.abbr || 'CO';
  doc.name = `${doc.cost_center_name.trim()} - ${abbr}`;
}

async function validate(doc, frappe) {
  doc.cost_center_name = (doc.cost_center_name || '').trim();
  if (doc.parent_cost_center) {
    if (doc.parent_cost_center === doc.name) {
      frappe.throw('Cost Center cannot be its own parent');
    }
    const parent = await frappe.db.getList('Cost Center', {
      filters: { name: doc.parent_cost_center }, fields: ['is_group', 'company'], limit: 1,
    }).then((r) => r[0]).catch(() => null);
    if (parent) {
      if (!parent.is_group) frappe.throw(`Parent ${doc.parent_cost_center} is not a group`);
      if (doc.company && parent.company !== doc.company) {
        frappe.throw('Parent Cost Center must belong to the same Company');
      }
    }
  }
  doc.disabled = doc.disabled ?? 0;
}

export default { autoname, validate };
