// Port of module_def.py: name = module_name, app tracking.
function autoname(doc) { doc.name = doc.module_name; }
async function validate(doc, frappe) {
  doc.app_name = doc.app_name || 'erp_mern';
}
export default { autoname, validate };
