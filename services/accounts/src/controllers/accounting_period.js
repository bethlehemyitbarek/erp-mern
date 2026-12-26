// Port of accounting_period.py: autoname "name-company", overlap guard.
async function autoname(doc, frappe) {
  doc.name = `${doc.period_name}-${doc.company}`;
}

async function validate(doc, frappe) {
  const start = new Date(doc.start_date);
  const end = new Date(doc.end_date);
  if (end <= start) frappe.throw('Start Date cannot be after End Date');
  const others = await frappe.db.getList('Accounting Period', {
    filters: { company: doc.company }, fields: ['name', 'start_date', 'end_date'],
  });
  for (const ap of others) {
    if (ap.name === doc.name) continue;
    if (new Date(ap.start_date) <= end && new Date(ap.end_date) >= start) {
      frappe.throw(`Overlaps with Accounting Period ${ap.name}`);
    }
  }
}

export default { autoname, validate };
