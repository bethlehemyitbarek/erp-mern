// Port of erpnext/accounts/general_ledger.py — creates GL Entry rows for a
// voucher, validates dr/cr balance, and cancels entries on voucher cancel.
const flt = (v, p = 2) => Number((parseFloat(v) || 0).toFixed(p));

/**
 * Post GL entries for a submitted voucher.
 * @param {object} frappe  the context facade (services-aware)
 * @param {Array} entries  [{account, debit, credit, party_type, party,
 *                          against, remarks, cost_center, project, is_advance}]
 * @param {object} voucher {doctype, name, posting_date, company}
 */
export async function makeGLEntries(frappe, entries, voucher, { mergeSimilar = true } = {}) {
  if (!entries?.length) return [];
  const normalized = normalizeGLEntries(entries, voucher);
  const merged = mergeSimilar ? mergeGLEntries(normalized) : normalized;
  validateBalanced(merged, voucher);
  const posted = [];
  for (const e of merged) {
    const doc = await frappe.insert('GL Entry', {
      ...e,
      doctype: 'GL Entry',
      posting_date: voucher.posting_date,
      transaction_date: voucher.transaction_date || voucher.posting_date,
      voucher_type: voucher.doctype,
      voucher_no: voucher.name,
      company: voucher.company,
      fiscal_year: await fiscalYear(frappe, voucher.posting_date),
      is_cancelled: 0,
      docstatus: 1,
    });
    posted.push(doc);
  }
  return posted;
}

function normalizeGLEntries(entries, voucher) {
  return entries.map((e) => ({
    ...e,
    debit: flt(e.debit),
    credit: flt(e.credit),
    debit_in_account_currency: flt(e.debit_in_account_currency ?? e.debit),
    credit_in_account_currency: flt(e.credit_in_account_currency ?? e.credit),
    remarks: e.remarks || `From ${voucher.doctype} ${voucher.name}`,
  }));
}

// Same account+cost_center+party rows get merged like Frappe does.
function mergeGLEntries(entries) {
  const map = new Map();
  for (const e of entries) {
    const key = [
      e.account, e.party_type, e.party, e.cost_center, e.project, e.against,
      e.is_advance,
    ].join('|');
    if (!map.has(key)) map.set(key, { ...e });
    else {
      const m = map.get(key);
      m.debit = flt(m.debit + e.debit);
      m.credit = flt(m.credit + e.credit);
      m.debit_in_account_currency = flt(
        m.debit_in_account_currency + e.debit_in_account_currency);
      m.credit_in_account_currency = flt(
        m.credit_in_account_currency + e.credit_in_account_currency);
    }
  }
  // drop zero rows
  return [...map.values()].filter(
    (e) => flt(e.debit - e.credit) !== 0 || e.debit || e.credit
  );
}

function validateBalanced(entries, voucher) {
  const dr = entries.reduce((s, e) => s + flt(e.debit), 0);
  const cr = entries.reduce((s, e) => s + flt(e.credit), 0);
  if (Math.abs(dr - cr) > 0.005) {
    frappe.throw(
      `Debit and Credit not equal for ${voucher.doctype} ${voucher.name}. ` +
        `Difference is ${flt(dr - cr)}.`
    );
  }
}

export async function cancelGLEntries(frappe, voucher) {
  const gles = await frappe.db.getList('GL Entry', {
    filters: { voucher_type: voucher.doctype, voucher_no: voucher.name, is_cancelled: 0 },
  });
  for (const gle of gles) {
    await frappe.db.setValue('GL Entry', gle.name, { is_cancelled: 1 });
  }
  return gles.length;
}

async function fiscalYear(frappe, postingDate) {
  const d = postingDate ? new Date(postingDate) : new Date();
  const years = await frappe.db.getList('Fiscal Year', {
    filters: {
      year_start_date: { $lte: d },
      year_end_date: { $gte: d },
      disabled: { $ne: 1 },
    },
    limit: 1,
  });
  return years[0]?.name || 'Current';
}

// ---- account balance helpers -----------------------------------------------
export async function getAccountBalance(frappe, account, company) {
  const gles = await frappe.db.getList('GL Entry', {
    filters: { account, company, is_cancelled: 0 },
    fields: ['debit', 'credit'],
  });
  const dr = gles.reduce((s, g) => s + flt(g.debit), 0);
  const cr = gles.reduce((s, g) => s + flt(g.credit), 0);
  return flt(dr - cr);
}

export async function getPartyBalance(frappe, { partyType, party, company, account }) {
  const filters = { party_type: partyType, party, company, is_cancelled: 0 };
  if (account) filters.account = account;
  const gles = await frappe.db.getList('GL Entry', { filters, fields: ['debit', 'credit'] });
  const dr = gles.reduce((s, g) => s + flt(g.debit), 0);
  const cr = gles.reduce((s, g) => s + flt(g.credit), 0);
  return flt(dr - cr); // +ve = customer owes us; -ve = we owe supplier
}
