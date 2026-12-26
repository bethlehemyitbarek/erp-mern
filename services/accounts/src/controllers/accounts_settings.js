// Port of accounts_settings.py core: single settings doc — defaults.
async function validate(doc, frappe) {
  doc.auto_accounting_for_stock = doc.auto_accounting_for_stock ?? 1;
  doc.allow_stale = doc.allow_stale ?? 1;
  doc.frozen_accounts_modifier = doc.frozen_accounts_modifier || '';
  doc.over_billing_allowance = doc.over_billing_allowance ?? 0;
  doc.acc_frozen_upto = doc.acc_frozen_upto;
}
export default { validate };
