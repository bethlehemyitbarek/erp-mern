// Port of pegged_currencies.py core: peg table completeness.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  for (const row of doc.pegged_currency_item || doc.currencies || []) {
    if (!row.source_currency || !row.pegged_currency) {
      frappe.throw('Each peg row needs source and pegged currency');
    }
    row.pegged_exchange_rate = flt(row.pegged_exchange_rate);
    if (row.pegged_exchange_rate <= 0) {
      frappe.throw('Pegged exchange rate must be positive');
    }
  }
}
export default { validate };
