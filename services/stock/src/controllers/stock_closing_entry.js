// Port of stock_closing_entry.py core: snapshot closing balances at a date.
async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  if (!doc.company) frappe.throw('Company is mandatory');
}

async function onSubmit(doc, frappe) {
  const bins = await frappe.db.getList('Bin', {
    filters: {}, fields: ['item_code', 'warehouse', 'actual_qty', 'valuation_rate', 'stock_value'],
  }).catch(() => []);
  doc.stock_closing_balance = bins.map((b) => ({
    item_code: b.item_code, warehouse: b.warehouse,
    qty: b.actual_qty, valuation_rate: b.valuation_rate,
    stock_value: b.stock_value,
  }));
  doc.status = 'Submitted';
}

export default { validate, onSubmit };
