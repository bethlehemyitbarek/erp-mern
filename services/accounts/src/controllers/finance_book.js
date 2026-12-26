// Port of finance_book.py: finance_book_name required → used as name.
async function validate(doc, frappe) {
  if (!doc.finance_book_name) frappe.throw('Finance Book Name is mandatory');
}

export default { validate };
