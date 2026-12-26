async function autoname(doc, frappe) {
  doc.name = doc.tariff_number;
}
async function validate(doc, frappe) {
  if (!doc.tariff_number) frappe.throw('Tariff Number is mandatory');
}
export default { autoname, validate };
