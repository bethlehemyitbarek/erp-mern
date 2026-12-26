// Port of journal_entry_template.py: validates template accounts,
// creates Journal Entry from template via method.
export const methods = {
  'accounts.create_journal_entry': async (frappe, body) => {
    const { template, posting_date, company } = body;
    const tpl = await frappe.services.getDoc('Journal Entry Template', template).catch(() => null);
    if (!tpl) frappe.throw('Journal Entry Template not found');
    const je = await frappe.services.insert('Journal Entry', {
      voucher_type: tpl.voucher_type,
      company: company || tpl.company,
      posting_date: posting_date || new Date(),
      accounts: (tpl.accounts || []).map((a) => ({
        account: a.account, party_type: a.party_type, party: a.party,
        cost_center: a.cost_center, debit: a.debit, credit: a.credit,
      })),
    });
    return je;
  },
};

async function validate(doc, frappe) {
  if (!(doc.accounts || []).length) {
    frappe.throw('Journal Entry Template requires at least one account row');
  }
}

export default { validate, methods };
