// Port of serial_no.py core: name = serial_no, status rules, warehouse.
async function autoname(doc, frappe) {
  doc.name = (doc.serial_no || '').trim();
}

async function validate(doc, frappe) {
  if (!doc.serial_no) frappe.throw('Serial No is mandatory');
  doc.serial_no = doc.serial_no.trim();
  doc.status = doc.status || (doc.warehouse ? 'Active' : 'Inactive');
  if (doc.purchase_document_no && doc.status === 'Inactive') {
    doc.status = 'Active';
  }
  if (doc.delivery_document_no) doc.status = 'Delivered';
}

export default { autoname, validate };
