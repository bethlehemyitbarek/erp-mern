// Port of token_cache.py.
async function validate(doc, frappe) {
  doc.access_token = doc.access_token || '';
  doc.refresh_token = doc.refresh_token || '';
  doc.expires_in = doc.expires_in ?? 0;
}
export default { validate };
