// Port of share_type.py: title → name.
async function validate(doc, frappe) {
  if (!doc.share_type) frappe.throw('Share Type is mandatory');
}
export default { validate };
