// Port of appraisal_template.py: KRA rows.
async function validate(doc, frappe) {
  if (!doc.appraisal_template) frappe.throw('Template name is required');
  let weight = 0;
  for (const k of doc.kras || []) weight += k.per_weightage || 0;
  if ((doc.kras || []).length && Math.round(weight) !== 100) {
    frappe.throw(`KRA weights must total 100, got ${weight}`);
  }
}
export default { validate };
