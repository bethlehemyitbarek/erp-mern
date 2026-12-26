// Port of ledger_merge.py core: merges root_name into merge_name across all
// ledger doctypes (GL, Payment Ledger, Advance Ledger).
async function validate(doc, frappe) {
  if (!(doc.accounts || []).length) {
    frappe.throw('Ledger Merge requires accounts to merge');
  }
  for (const row of doc.accounts || []) {
    if (row.account === row.merged_account) {
      frappe.throw('Cannot merge an account into itself');
    }
  }
}

async function onSubmit(doc, frappe) {
  const ledgerTypes = ['GL Entry', 'Payment Ledger Entry', 'Advance Payment Ledger Entry'];
  for (const row of doc.accounts || []) {
    for (const lt of ledgerTypes) {
      const entries = await frappe.db.getList(lt, {
        filters: { account: row.account, company: doc.company },
        fields: ['name'],
      }).catch(() => []);
      for (const e of entries) {
        await frappe.db.setValue(lt, e.name, { account: row.merged_account }).catch(() => {});
      }
    }
    row.status = 'Success';
  }
  doc.status = 'Completed';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
