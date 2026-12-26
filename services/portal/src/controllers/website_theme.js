// Port of website_theme.py: scss compilation stub.
async function validate(doc, frappe) {
  if (!doc.theme) frappe.throw('Theme name is required');
  doc.theme_scss = doc.theme_scss || '';
  doc.custom_scss = doc.custom_scss || '';
  doc.primary_color = doc.primary_color || '#000000';
}
export default { validate };
