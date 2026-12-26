// Port of buying_settings.py: single-doc defaults + sanity checks.
async function validate(doc, frappe) {
  doc.supp_master_name = doc.supp_master_name || 'Supplier Name';
  doc.po_required = doc.po_required || 'No';
  doc.pr_required = doc.pr_required || 'No';
  doc.maintain_same_rate = doc.maintain_same_rate ?? 0;
  if (doc.backflush_raw_materials_of_subcontract_based_on &&
      !['BOM', 'Material Transferred for Subcontract'].includes(doc.backflush_raw_materials_of_subcontract_based_on)) {
    frappe.throw('Invalid backflush basis');
  }
}
export default { validate };
