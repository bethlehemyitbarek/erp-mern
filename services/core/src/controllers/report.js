// Port of report.py: report types + module rules.
async function validate(doc, frappe) {
  if (!doc.report_name) frappe.throw('Report Name is required');
  doc.report_type = doc.report_type || 'Report Builder';
  doc.ref_doctype = doc.ref_doctype || doc.document_type;
  if (!doc.ref_doctype) frappe.throw('Reference DocType is required');
  if (doc.report_type === 'Query Report' && !doc.query) {
    frappe.throw('Query Reports need a query');
  }
  doc.disabled = doc.disabled ?? 0;
}
export default { validate };
