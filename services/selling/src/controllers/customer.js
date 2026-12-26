// Port of customer.py core: name from customer_name, defaults, groups.
async function validate(doc, frappe) {
  if (!doc.customer_name) frappe.throw('Customer Name is mandatory');
  doc.customer_name = doc.customer_name.trim();
  doc.disabled = doc.disabled ?? 0;
  doc.is_internal_customer = doc.is_internal_customer ?? 0;
}

export default { validate };
