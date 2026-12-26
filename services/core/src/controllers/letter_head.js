// Port of letter_head.py: source required, footer optional.
async function validate(doc, frappe) {
  if (!doc.letter_head_name) frappe.throw('Letter Head Name is required');
  doc.disabled = doc.disabled ?? 0;
}
export default { validate };
