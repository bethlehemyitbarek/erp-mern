// Port of issue.py core: status flow, SLA-ish fields, raised_by.
async function validate(doc, frappe) {
  doc.status = doc.status || 'Open';
  doc.opening_date = doc.opening_date || new Date();
  if (doc.status === 'Closed' && !doc.resolution_date) {
    doc.resolution_date = new Date();
  }
  if (!doc.raised_by && doc.email_account) {
    doc.raised_by = doc.email_account;
  }
}

export default { validate };
