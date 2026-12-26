// Port of item_alternative.py core.
async function validate(doc, frappe) {
  if (!doc.item_code || !doc.alternative_item_code) {
    frappe.throw('Item Code and Alternative Item Code are mandatory');
  }
  if (doc.item_code === doc.alternative_item_code) {
    frappe.throw('An item cannot be its own alternative');
  }
  doc.two_way = doc.two_way ?? 0;
}

export default { validate };
