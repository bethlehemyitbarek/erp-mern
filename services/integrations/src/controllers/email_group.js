// Port of email_group.py: members dedup.
function autoname(doc) { doc.name = doc.name || doc.title; }
async function validate(doc, frappe) {
  const seen = new Set();
  for (const m of doc.members || []) {
    if (seen.has(m.email)) frappe.throw(`Duplicate member ${m.email}`);
    seen.add(m.email);
  }
  doc.total_subscribers = seen.size;
}
export default { autoname, validate };
