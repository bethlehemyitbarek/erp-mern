// Port of user_group.py: member dedup.
async function validate(doc, frappe) {
  const seen = new Set();
  for (const m of doc.user_group_members || []) {
    if (seen.has(m.user)) frappe.throw(`Duplicate member ${m.user}`);
    seen.add(m.user);
  }
}
export default { validate };
