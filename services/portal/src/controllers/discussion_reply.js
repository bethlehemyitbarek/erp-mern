// Port of discussion_reply.py.
async function validate(doc, frappe) {
  if (!doc.topic) frappe.throw('Topic is required');
  if (!doc.reply) frappe.throw('Reply is required');
}
export default { validate };
