// Port of employee_separation.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.resignation_letter_date) frappe.throw('Resignation Letter Date is required');
}
function onSubmit(doc) { doc.boarding_status = 'Completed'; }
function onCancel(doc) { doc.boarding_status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
