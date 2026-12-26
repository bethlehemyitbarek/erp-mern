// Port of job_opening.py: designation + dates, route slug.
async function validate(doc, frappe) {
  if (!doc.job_title) frappe.throw('Job Title is required');
  doc.posted_on = doc.posted_on || new Date();
  if (doc.closes_on && new Date(doc.closes_on) < new Date(doc.posted_on)) {
    frappe.throw('Closes On cannot be before Posted On');
  }
  doc.status = doc.status || 'Open';
  if (!doc.route) {
    doc.route = 'jobs/' + doc.job_title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }
}
export default { validate };
