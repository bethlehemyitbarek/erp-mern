// Port of email_domain.py.
async function validate(doc, frappe) {
  if (!doc.domain_name) frappe.throw('Domain Name is required');
  if (doc.incoming_port && (doc.incoming_port < 1 || doc.incoming_port > 65535)) {
    frappe.throw('Invalid port');
  }
}
function autoname(doc) { doc.name = doc.domain_name; }
export default { autoname, validate };
