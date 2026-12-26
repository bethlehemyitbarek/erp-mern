// Port of website_slideshow.py.
async function validate(doc, frappe) {
  if (!doc.slideshow_name) frappe.throw('Slideshow Name is required');
  for (const s of doc.slideshow_items || []) {
    if (!s.image) frappe.throw('Slide rows need image');
  }
}
export default { validate };
