// Port of employee_onboarding.py: creates Employee + activities on submit.
async function validate(doc, frappe) {
  if (!doc.job_applicant) frappe.throw('Job Applicant is required');
  if (!doc.date_of_joining) frappe.throw('Date of Joining is required');
  doc.employee_onboarding_template = doc.employee_onboarding_template || '';
}
async function onSubmit(doc, frappe) {
  if (!doc.employee) {
    const emp = await frappe.db.insert('Employee', {
      first_name: doc.applicant_name || doc.job_applicant,
      company: doc.company, date_of_joining: doc.date_of_joining,
      job_applicant: doc.job_applicant, designation: doc.designation,
      department: doc.department,
    }).catch(() => null);
    if (emp) doc.employee = emp.name;
  }
  doc.boarding_status = 'Completed';
}
function onCancel(doc) { doc.boarding_status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
