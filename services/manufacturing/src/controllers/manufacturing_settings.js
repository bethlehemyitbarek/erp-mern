// Port of manufacturing_settings.py: defaults for backflushing, wip warehouse.
async function validate(doc, frappe) {
  doc.job_card_excess_transfer = doc.job_card_excess_transfer ?? 0;
  doc.backflush_raw_materials_based_on = doc.backflush_raw_materials_based_on || 'BOM';
  doc.default_wip_warehouse = doc.default_wip_warehouse || '';
  doc.default_fg_warehouse = doc.default_fg_warehouse || '';
  if (doc.overproduction_allowance_percentage != null &&
      (doc.overproduction_allowance_percentage < 0 || doc.overproduction_allowance_percentage > 100)) {
    frappe.throw('Overproduction allowance must be 0-100');
  }
}
export default { validate };
