// Port of item_attribute.py core: autoname, values or range exclusive.
import { flt } from '@erp/erp-lib';

async function autoname(doc, frappe) {
  doc.name = doc.attribute_name;
}

async function validate(doc, frappe) {
  if (!doc.attribute_name) frappe.throw('Attribute Name is mandatory');
  doc.numeric_values = doc.numeric_values ?? 0;
  if (doc.numeric_values) {
    doc.from_range = flt(doc.from_range);
    doc.to_range = flt(doc.to_range);
    if (doc.from_range >= doc.to_range) {
      frappe.throw('From Range must be less than To Range');
    }
  } else if (!(doc.item_attribute_values || []).length) {
    frappe.throw('Attribute requires at least one value (or set numeric range)');
  }
}

export default { autoname, validate };
