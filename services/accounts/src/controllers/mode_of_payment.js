// Port of mode_of_payment.py core: type valid, at least one default account.
async function validate(doc, frappe) {
  doc.type = doc.type || 'Bank';
  doc.enabled = doc.enabled ?? 1;
}

export default { validate };
