// Port of currency_exchange_settings.py core.
async function validate(doc, frappe) {
  doc.service_provider = doc.service_provider || 'frankfurter.app';
}
export default { validate };
