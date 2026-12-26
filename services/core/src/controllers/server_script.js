// Port of server_script.py: script_type + api safety. NOTE: we do NOT eval
// arbitrary JS for security; scripts are stored but executed only via a
// sandboxed allowlist (matches Frappe's RestrictedPython spirit).
const DANGEROUS = /process\.|child_process|require\(|import\(|fs\.|eval\(|Function\(/;
async function validate(doc, frappe) {
  if (!doc.script_type) frappe.throw('Script Type is required');
  if (!doc.script) frappe.throw('Script is required');
  if (DANGEROUS.test(doc.script)) {
    frappe.throw('Script contains disallowed constructs (fs/eval/require/etc.)');
  }
  if (doc.script_type === 'API' && !doc.api_method) {
    frappe.throw('API method name is required');
  }
  doc.disabled = doc.disabled ?? 0;
}
export default { validate };
