// Port of financial_report_template.py core: rows reference accounts.
async function validate(doc, frappe) {
  if (!doc.report_type) frappe.throw('Report Type is mandatory');
  for (const row of doc.financial_report_rows || []) {
    if (!row.account) frappe.throw('Every report row needs an Account');
  }
}

export default { validate };
