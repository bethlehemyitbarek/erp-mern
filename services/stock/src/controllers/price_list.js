// Port of price_list.py core: name from price_list_name, one of buying/selling.
async function autoname(doc, frappe) {
  doc.name = doc.price_list_name;
}

async function validate(doc, frappe) {
  if (!doc.price_list_name) frappe.throw('Price List Name is mandatory');
  if (!doc.buying && !doc.selling) {
    frappe.throw('Price List must be Buying and/or Selling');
  }
  doc.enabled = doc.enabled ?? 1;
}

export default { autoname, validate };
