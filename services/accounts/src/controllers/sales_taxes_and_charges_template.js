// Port of sales_taxes_and_charges_template.py core: row order, dedupe check.
async function autoname(doc, frappe) {
  doc.name = doc.title;
}

async function validate(doc, frappe) {
  doc.title = doc.title || doc.name;
  doc.disabled = doc.disabled ?? 0;
  const heads = new Set();
  for (const t of doc.taxes || []) {
    if (!t.account_head) frappe.throw('Account Head required in tax rows');
    const key = `${t.account_head}|${t.charge_type}|${t.row_id || ''}`;
    if (heads.has(key)) frappe.throw(`Duplicate tax row: ${t.account_head}`);
    heads.add(key);
  }
}

export default { autoname, validate };
