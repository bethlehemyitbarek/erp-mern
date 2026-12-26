async function autoname(doc, frappe) {
  doc.name = doc.parameter;
}
async function validate(doc, frappe) {
  if (!doc.parameter) frappe.throw('Parameter name is mandatory');
}
export default { autoname, validate };
