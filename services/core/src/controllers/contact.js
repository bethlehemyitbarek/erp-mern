// Port of contact.py: name composition, primary email/phone.
function autoname(doc) {
  const parts = [doc.first_name, doc.middle_name, doc.last_name].filter(Boolean);
  doc.name = parts.join(' ') || doc.email_id || 'Contact';
}
async function validate(doc, frappe) {
  doc.status = doc.status || 'Passive';
  const emails = doc.email_ids || [];
  const phones = doc.phone_nos || [];
  doc.email_id = doc.email_id || emails.find((e) => e.is_primary)?.email_id || emails[0]?.email_id;
  doc.phone = doc.phone || phones.find((p) => p.is_primary_phone)?.phone || phones[0]?.phone;
  doc.mobile_no = doc.mobile_no || phones.find((p) => p.is_primary_mobile_no)?.phone;
  for (const l of doc.links || []) {
    if (!l.link_doctype || !l.link_name) frappe.throw('Link rows need link_doctype + link_name');
  }
}
export default { autoname, validate };
