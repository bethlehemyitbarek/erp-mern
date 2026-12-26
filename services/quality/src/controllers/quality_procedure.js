// Port of quality_procedure.py: name + nested procedures.
async function validate(doc, frappe) {
  if (!doc.procedure) frappe.throw('Procedure is required');
  for (const p of doc.procedures || []) {
    if (p.procedure === doc.name) frappe.throw('Procedure cannot contain itself');
  }
}
export default { validate };
