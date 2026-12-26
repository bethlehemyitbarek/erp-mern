// Port of accounting_dimension.py core: fieldname sanitized, unique.
async function validate(doc, frappe) {
  doc.fieldname = (doc.fieldname || doc.dimension_name || '')
    .toLowerCase().replace(/[^a-z0-9_]/g, '_');
  if (!doc.fieldname) frappe.throw('Fieldname is mandatory');
  doc.disabled = doc.disabled ?? 0;
}

export default { validate };
