// Port of tax_rule.py core: tax template required when creating GL,
// at least one filter condition, priority default.
async function validate(doc, frappe) {
  doc.tax_type = doc.tax_type || 'Sales';
  doc.priority = doc.priority ?? 1;
  const hasCondition = [
    'customer', 'supplier', 'item', 'item_group', 'customer_group',
    'supplier_group', 'tax_category', 'billing_country', 'billing_state',
    'billing_city', 'billing_zipcode', 'shipping_country', 'shipping_state',
    'shipping_city', 'shipping_zipcode', 'company', 'transaction_date',
  ].some((f) => doc[f]);
  if (!hasCondition) {
    frappe.throw('At least one filter condition is required');
  }
  if (doc.use_for_shopping_cart && !doc.sales_taxes_and_charges_template &&
      !doc.purchase_taxes_and_charges_template && !doc.tax_template) {
    frappe.throw('Tax Template is mandatory');
  }
}

export default { validate };
