// MPS: schedule rows by period.
async function validate(doc, frappe) {
  if (!doc.posting_date) doc.posting_date = new Date();
  for (const r of doc.mps_items || []) {
    if (!r.item_code) frappe.throw('MPS rows need item_code');
  }
}
export default { validate };
