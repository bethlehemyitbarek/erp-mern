// Port of crm_settings.py.
async function validate(doc, frappe) {
  doc.campaign_frequency = doc.campaign_frequency || 'Daily';
  doc.auto_close_opportunity = doc.auto_close_opportunity ?? 0;
}
export default { validate };
