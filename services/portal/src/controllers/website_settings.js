// Port of website_settings.py: branding + navbar items.
async function validate(doc, frappe) {
  doc.brand_html = doc.brand_html || '';
  doc.home_page = doc.home_page || 'home';
  for (const item of doc.top_bar_items || []) {
    if (!item.label) frappe.throw('Top bar rows need label');
  }
}
export default { validate };
