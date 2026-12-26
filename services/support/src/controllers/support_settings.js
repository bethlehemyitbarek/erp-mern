async function validate(doc, frappe) {
  doc.track_service_level_agreement = doc.track_service_level_agreement ?? 1;
}
export default { validate };
