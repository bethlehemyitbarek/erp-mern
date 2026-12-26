// Port of ledger_health_monitor.py core.
async function validate(doc, frappe) {
  doc.enable_health_monitoring = doc.enable_health_monitoring ?? 0;
}
export default { validate };
