// Port of bisect_accounting_statements.py: statement bisection settings.
async function validate(doc, frappe) {
  doc.periodicity = doc.periodicity || 'Monthly';
}
export default { validate };
