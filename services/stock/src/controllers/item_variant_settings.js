// Port of item_variant_settings.py core.
async function validate(doc, frappe) {
  doc.allow_rename_variant = doc.allow_rename_variant ?? 1;
  doc.copy_attributes_to_variants = doc.copy_attributes_to_variants ?? 1;
}
export default { validate };
