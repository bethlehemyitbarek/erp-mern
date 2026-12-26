// Port of leave_block_list.py.
async function validate(doc, frappe) {
  if (!doc.leave_block_list_name) frappe.throw('Name is required');
  for (const d of doc.leave_block_list_dates || []) {
    if (!d.block_date) frappe.throw('Block list rows need block_date');
  }
}
export default { validate };
