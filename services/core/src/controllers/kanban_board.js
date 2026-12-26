// Port of kanban_board.py: reference doctype + column field.
async function validate(doc, frappe) {
  if (!doc.reference_doctype) frappe.throw('Reference DocType is required');
  doc.field_name = doc.field_name || 'status';
  const cols = doc.columns || [];
  if (cols.length) {
    const names = new Set(cols.map((c) => c.column_name));
    if (names.size !== cols.length) frappe.throw('Duplicate column names');
  }
}
export default { validate };
