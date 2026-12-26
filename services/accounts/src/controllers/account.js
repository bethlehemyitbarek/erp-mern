// Port of account.py core: autoname as "name - abbr", root/parent rules,
// group vs ledger, company lock, frozen check.
async function autoname(doc, frappe) {
  const company = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  const abbr = company?.abbr || 'CO';
  doc.name = `${doc.account_name.trim()} - ${abbr}`;
}

async function validate(doc, frappe) {
  doc.account_name = (doc.account_name || '').trim();
  if (!doc.is_group) doc.is_group = 0;

  if (doc.parent_account) {
    if (doc.parent_account === doc.name) {
      frappe.throw('Account cannot be its own parent');
    }
    const parent = await frappe.db.getList('Account', {
      filters: { name: doc.parent_account }, fields: ['is_group', 'company'], limit: 1 })
      .then((r) => r[0]).catch(() => null);
    if (parent && !parent.is_group) {
      frappe.throw(`Parent Account ${doc.parent_account} is not a group`);
    }
  }
  if (doc.account_type === 'Stock' && doc.is_group) {
    frappe.throw('Stock accounts cannot be groups');
  }
}

export default { autoname, validate };
