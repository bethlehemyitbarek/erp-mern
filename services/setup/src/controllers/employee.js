// Port of employee.py core: name display, status, user linkage, dates.
async function validate(doc, frappe) {
  doc.employee_name = [doc.first_name, doc.middle_name, doc.last_name]
    .filter(Boolean).join(' ');
  doc.status = doc.status || 'Active';
  if (doc.date_of_joining && doc.relieving_date &&
      new Date(doc.relieving_date) < new Date(doc.date_of_joining)) {
    frappe.throw('Relieving Date cannot be before Date of Joining');
  }
  if (doc.status === 'Left' && !doc.relieving_date) {
    doc.relieving_date = new Date();
  }
}

export default { validate };
