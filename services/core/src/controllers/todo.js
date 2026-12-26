// Port of todo.py: status/assignment rules.
async function validate(doc, frappe) {
  if (!doc.description) frappe.throw('Description is required');
  doc.status = doc.status || 'Open';
  doc.priority = doc.priority || 'Medium';
  if (doc.status === 'Closed' && !doc.date) doc.date = new Date();
}
function onUpdate(doc, frappe) {
  if (doc.allocated_to) {
    frappe.insert('Notification Log', {
      subject: `ToDo assigned: ${(doc.description || '').slice(0, 60)}`,
      for_user: doc.allocated_to, type: 'Assignment', document_type: 'ToDo', document_name: doc.name,
    }).catch(() => {});
  }
}
export default { validate, onUpdate };
