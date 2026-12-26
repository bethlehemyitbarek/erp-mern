// Port of party_specific_item.py: unique (party_type, party, item).
async function validate(doc, frappe) {
  if (!doc.party_type) frappe.throw('Party Type is required');
  if (!doc.party) frappe.throw('Party is required');
  if (!doc.restrict_based_on) frappe.throw('Restrict Based On is required');
  const itemField = doc.restrict_based_on === 'Item' ? 'item_code' : 'item_group';
  if (!doc[itemField]) frappe.throw(`${doc.restrict_based_on} is required`);
  const dup = await frappe.db.getList('Party Specific Item', {
    filters: { party_type: doc.party_type, party: doc.party,
      restrict_based_on: doc.restrict_based_on,
      [itemField]: doc[itemField], name: ['!=', doc.name] }, limit: 1 });
  if (dup.length) frappe.throw('This party/item restriction already exists');
}
export default { validate };
