// Port of holiday_list.py: holiday date list, weekly offs, range rules.
async function validate(doc, frappe) {
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date are required');
  if (new Date(doc.from_date) > new Date(doc.to_date)) {
    frappe.throw('From Date cannot be after To Date');
  }
  const seen = new Set();
  for (const h of doc.holidays || []) {
    const key = new Date(h.holiday_date).toISOString().slice(0, 10);
    if (seen.has(key)) frappe.throw(`Duplicate holiday date ${key}`);
    seen.add(key);
  }
  doc.total_holidays = (doc.holidays || []).length;
}
export default { validate };
