// Port of color.py: name = color, hex sanity.
function autoname(doc) { doc.name = doc.color || doc.name; }
async function validate(doc, frappe) {
  if (doc.color && !/^#?[0-9a-fA-F]{3,8}$/.test(doc.color) && !doc.color.match(/^\w+$/)) {
    frappe.throw('Invalid color');
  }
}
export default { autoname, validate };
