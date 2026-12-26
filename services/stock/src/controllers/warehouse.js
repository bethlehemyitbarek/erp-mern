// Port of warehouse.py core: autoname "name - abbr", parent tree, group rules.
async function autoname(doc, frappe) {
  const company = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  const abbr = company?.abbr || 'CO';
  doc.name = doc.warehouse_name ? `${doc.warehouse_name.trim()} - ${abbr}` : doc.name;
}

async function validate(doc, frappe) {
  doc.warehouse_name = (doc.warehouse_name || '').trim();
  doc.is_group = doc.is_group ?? 0;
  doc.disabled = doc.disabled ?? 0;
  if (doc.parent_warehouse) {
    if (doc.parent_warehouse === doc.name) {
      frappe.throw('Warehouse cannot be its own parent');
    }
    const parent = await frappe.db.getList('Warehouse', {
      filters: { name: doc.parent_warehouse }, fields: ['is_group', 'company'], limit: 1,
    }).then((r) => r[0]).catch(() => null);
    if (parent) {
      if (!parent.is_group) frappe.throw(`Parent ${doc.parent_warehouse} is not a group`);
      if (doc.company && parent.company !== doc.company) {
        frappe.throw('Parent Warehouse must belong to the same Company');
      }
    }
  }
}

export default { autoname, validate };
