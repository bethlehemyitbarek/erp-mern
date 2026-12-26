// Port of pos_invoice_merge_log.py: merges submitted POS invoices into a
// consolidated Sales Invoice.
async function validate(doc, frappe) {
  if (!doc.posting_date) doc.posting_date = new Date();
}

async function onSubmit(doc, frappe) {
  const refs = doc.pos_invoices || doc.invoices || [];
  const allItems = [];
  for (const ref of refs) {
    const inv = await frappe.services
      .getDoc('POS Invoice', ref.pos_invoice || ref.name).catch(() => null);
    if (!inv || inv.consolidated_invoice) continue;
    for (const item of inv.items || []) {
      allItems.push({ ...item, pos_invoice: inv.name });
    }
    await frappe.services.setValue('POS Invoice', inv.name, {
      consolidated_invoice: doc.name, status: 'Consolidated',
    }).catch(() => {});
  }
  if (allItems.length) {
    const first = await frappe.services
      .getDoc('POS Invoice', refs[0].pos_invoice || refs[0].name).catch(() => null);
    await frappe.services.insert('Sales Invoice', {
      customer: first?.customer, company: doc.company || first?.company,
      is_consolidated: 1, pos_invoice_merge_log: doc.name,
      posting_date: doc.posting_date,
      items: allItems.map((i) => ({
        item_code: i.item_code, item_name: i.item_name, qty: i.qty,
        rate: i.rate, uom: i.uom, income_account: i.income_account,
      })),
    });
  }
}

async function onCancel(doc, frappe) {
  const refs = doc.pos_invoices || doc.invoices || [];
  for (const ref of refs) {
    await frappe.services.setValue('POS Invoice', ref.pos_invoice || ref.name, {
      consolidated_invoice: null, status: 'Paid',
    }).catch(() => {});
  }
}

export default { validate, onSubmit, onCancel };
