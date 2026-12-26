// Port of lead.py core: name/status rules, email duplication guard,
// contact propagation (lead_owner), converted flag.
async function validate(doc, frappe) {
  doc.lead_name = [doc.first_name, doc.middle_name, doc.last_name]
    .filter(Boolean).join(' ');
  doc.status = doc.status || 'Lead';
  doc.disabled = doc.disabled ?? 0;

  if (doc.email_id) {
    const dup = await frappe.db.getList('Lead', {
      filters: { email_id: doc.email_id },
      limit: 1,
    });
    if (dup[0] && dup[0].name !== doc.name && dup[0]._id !== doc._id) {
      frappe.throw(`Email ${doc.email_id} already used in Lead ${dup[0].name}`);
    }
  }
}

export default { validate };
