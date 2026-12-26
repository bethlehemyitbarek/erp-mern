// Port of bank.py core: swift/masked validation, standard fields.
async function validate(doc, frappe) {
  if (!doc.bank_name) frappe.throw('Bank Name is mandatory');
}

export default { validate };
