// Port of fiscal_year.py: date order, no overlap (per company scope), auto-name.
async function autoname(doc, frappe) {
  if (!doc.name || doc.name === '') {
    doc.name = doc.year || doc.year_start_date
      ? String(new Date(doc.year_start_date).getFullYear())
      : undefined;
  }
}

async function validate(doc, frappe) {
  const start = new Date(doc.year_start_date);
  const end = new Date(doc.year_end_date);
  if (end <= start) {
    frappe.throw('Year End Date cannot be before Year Start Date');
  }
  // overlap check (same scope = all companies when doc.companies empty)
  const others = await frappe.db.getList('Fiscal Year', {
    filters: { disabled: { $ne: 1 } }, fields: ['name', 'year_start_date', 'year_end_date', 'companies'],
  });
  const myCompanies = (doc.companies || []).map((c) => c.company);
  for (const y of others) {
    if (y.name === doc.name) continue;
    const overlaps = new Date(y.year_start_date) <= end && new Date(y.year_end_date) >= start;
    if (!overlaps) continue;
    const theirCompanies = (y.companies || []).map((c) => c.company);
    if (!myCompanies.length || !theirCompanies.length ||
        myCompanies.some((c) => theirCompanies.includes(c))) {
      frappe.throw(`Fiscal Year ${y.name} overlaps with ${start.toDateString()} – ${end.toDateString()}`);
    }
  }
  doc.disabled = doc.disabled ?? 0;
}

export default { autoname, validate };
