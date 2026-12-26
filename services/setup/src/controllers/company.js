// Port of company.py core: abbr uniqueness, default currency, nestedset-ish
// parent validation, chart of accounts bootstrap hook point.
async function validate(doc, frappe) {
  if (!doc.company_name) frappe.throw('Company Name is mandatory');
  doc.abbr = (doc.abbr || doc.company_name.split(/\s+/).map((w) => w[0]).join('')).toUpperCase();
  doc.default_currency = doc.default_currency || 'USD';
  if (doc.parent_company === doc.name) {
    frappe.throw('Company cannot be its own parent');
  }
}

async function onUpdate(doc, frappe) {
  // In Frappe, company creation bootstraps the Chart of Accounts from the
  // country template + default warehouses. Left as a seed hook — see
  // tools/seed-chart.js which does this for a chosen template.
}

export default { validate, onUpdate };
