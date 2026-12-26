// Port of domain_settings.py: tracks active domains.
async function validate(doc, frappe) {
  doc.active_domains = doc.active_domains || [];
}
export default { validate };
