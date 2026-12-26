// Tool doc: reads permission resolution for a doc/user pair.
async function read(doc, frappe) {
  if (!doc.doc_type || !doc.docname) frappe.throw('doc_type + docname required');
  const target = await frappe.services.getDoc(doc.doc_type, doc.docname).catch(() => null);
  doc.log = target ? 'readable' : 'not found / not permitted';
  return doc.log;
}
export default { methods: { read } };
