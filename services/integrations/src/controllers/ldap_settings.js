// Port of ldap_settings.py: server + base_dn required when enabled.
async function validate(doc, frappe) {
  doc.enabled = doc.enabled ?? 0;
  if (doc.enabled) {
    if (!doc.ldap_server_url) frappe.throw('LDAP Server URL is required');
    if (!doc.base_dn) frappe.throw('Base DN is required');
    if (!doc.password && !doc.bind_anonymously) frappe.throw('Password or anonymous bind required');
  }
  doc.ldap_search_path_for_user = doc.ldap_search_path_for_user || '';
}
export default { validate };
