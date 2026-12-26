async function validate(doc, frappe) {
  doc.enable = doc.enable ?? 0;
  if (doc.enable && !doc.client_id) frappe.msgprint('No Google client_id');
}
export default { validate };
