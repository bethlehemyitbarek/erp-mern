async function validate(doc, frappe) {
  doc.enable_push_notification_relay = doc.enable_push_notification_relay ?? 0;
}
export default { validate };
