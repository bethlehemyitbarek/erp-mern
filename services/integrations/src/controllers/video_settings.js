async function validate(doc, frappe) {
  doc.youtube_api_key = doc.youtube_api_key || '';
}
export default { validate };
