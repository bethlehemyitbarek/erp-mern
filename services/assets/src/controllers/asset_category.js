// Port of asset_category.py: finance book + account mappings.
async function validate(doc, frappe) {
  if (!doc.asset_category_name) frappe.throw('Asset Category Name is required');
  for (const fb of doc.finance_books || []) {
    if (!fb.finance_book) frappe.throw('Finance book row missing finance_book');
    if ((fb.total_number_of_depreciations ?? 0) <= 0) {
      frappe.throw('Total number of depreciations must be > 0');
    }
    if ((fb.frequency_of_depreciation ?? 0) <= 0) {
      frappe.throw('Frequency of depreciation must be > 0');
    }
  }
  for (const a of doc.accounts || []) {
    if (!a.company_name) frappe.throw('Account rows need company_name');
  }
}
export default { validate };
