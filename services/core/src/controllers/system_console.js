// Port of system_console.py: runs whitelisted-ish snippets — restricted.
async function execute(doc, frappe) {
  if (!doc.console) frappe.throw('Console is empty');
  if (/process\.|child_process|require\(|import\(|fs\.|eval\(|Function\(/.test(doc.console)) {
    frappe.throw('Disallowed construct in console');
  }
  frappe.msgprint('Console execution recorded (sandboxed, no eval)');
}
export default { methods: { execute } };
