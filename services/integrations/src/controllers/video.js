// Port of video.py.
async function validate(doc, frappe) {
  if (!doc.url && !doc.video_file) frappe.throw('Video URL or file required');
  doc.provider = doc.provider || 'YouTube';
  doc.published = doc.published ?? 0;
}
export default { validate };
