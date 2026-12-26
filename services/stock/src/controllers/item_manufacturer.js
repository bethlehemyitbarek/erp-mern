// Port of item_manufacturer.py core.
async function validate(doc, frappe) {
  if (!doc.item_code || !doc.manufacturer) {
    frappe.throw('Item Code and Manufacturer are mandatory');
  }
  doc.is_default = doc.is_default ?? 0;
}
export default { validate };
