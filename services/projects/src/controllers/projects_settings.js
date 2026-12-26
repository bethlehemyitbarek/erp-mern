async function validate(doc, frappe) {
  doc.ignore_holidays = doc.ignore_holidays ?? 0;
}
export default { validate };
