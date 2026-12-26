// Port of custom_field.py: valid fieldname/fieldtype, unique per dt.
const FIELDTYPES = ['Autocomplete','Attach','Attach Image','Barcode','Button','Check','Code','Color','Column Break','Currency','Data','Date','Datetime','Duration','Dynamic Link','Float','Fold','Geolocation','Heading','HTML','HTML Editor','Icon','Image','Int','JSON','Link','Long Text','Markdown Editor','Password','Percent','Phone','Read Only','Rating','Section Break','Select','Signature','Small Text','Tab Break','Table','Table MultiSelect','Text','Text Editor','Time'];
async function validate(doc, frappe) {
  if (!doc.dt) frappe.throw('DocType (dt) is required');
  if (!doc.fieldtype || !FIELDTYPES.includes(doc.fieldtype)) {
    frappe.throw('Invalid fieldtype');
  }
  if (!doc.fieldname) {
    doc.fieldname = (doc.label || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  }
  const dup = await frappe.db.getList('Custom Field', {
    filters: { dt: doc.dt, fieldname: doc.fieldname, name: ['!=', doc.name] }, limit: 1 });
  if (dup.length) frappe.throw(`Field ${doc.fieldname} already exists on ${doc.dt}`);
}
function autoname(doc) {
  if (!doc.fieldname) {
    doc.fieldname = (doc.label || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  }
  doc.name = `${doc.dt}-${doc.fieldname}`;
}
export default { autoname, validate };
