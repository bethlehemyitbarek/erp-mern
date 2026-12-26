// Port of bisect_nodes.py: ledger-health bisect tree node.
async function validate(doc, frappe) {
  doc.is_leaf = doc.is_leaf ?? 0;
}
export default { validate };
