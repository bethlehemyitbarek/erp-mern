// Port of file.py: url/content hash naming, folder rules.
import crypto from 'node:crypto';
function autoname(doc) {
  if (!doc.name) doc.name = crypto.randomBytes(10).toString('hex');
}
async function validate(doc, frappe) {
  if (!doc.file_url && !doc.file_name && !doc.content_hash) {
    frappe.throw('File needs file_url or file_name');
  }
  doc.is_folder = doc.is_folder ?? 0;
  doc.is_private = doc.is_private ?? 0;
  if (!doc.file_name && doc.file_url) {
    doc.file_name = decodeURIComponent(doc.file_url.split('/').pop());
  }
}
export default { autoname, validate };
