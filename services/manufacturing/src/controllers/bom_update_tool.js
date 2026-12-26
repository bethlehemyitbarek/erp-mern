// Tool doc: replace BOM across docs.
async function validate(doc, frappe) {
  if (!doc.current_bom || !doc.new_bom) frappe.throw('Current + New BOM are required');
  if (doc.current_bom === doc.new_bom) frappe.throw('BOMs must differ');
}
export default { validate };
