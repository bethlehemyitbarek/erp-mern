// Port of integration_request.py: remote call log.
async function validate(doc, frappe) {
  doc.integration_type = doc.integration_type || 'Remote';
  doc.integration_request_service = doc.integration_request_service || '';
  doc.status = doc.status || 'Queued';
}
export default { validate };
