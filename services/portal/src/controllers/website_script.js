// Injected JS/CSS snippet.
async function validate(doc, frappe) {
  if (!doc.javascript && !doc.css) frappe.throw('Script or CSS required');
}
export default { validate };
