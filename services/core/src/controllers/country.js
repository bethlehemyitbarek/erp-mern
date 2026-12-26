// Port: name = country_name.
function autoname(doc) { doc.name = doc.country_name; }
async function validate(doc, frappe) {
  doc.code = (doc.code || doc.country_name || '').slice(0, 3).toLowerCase();
}
export default { autoname, validate };
