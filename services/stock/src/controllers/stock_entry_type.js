// Port of stock_entry_type.py core: name from purpose.
async function autoname(doc, frappe) {
  doc.name = doc.name || doc.purpose;
}
async function validate(doc, frappe) {
  doc.purpose = doc.purpose || 'Material Issue';
}
export default { autoname, validate };
