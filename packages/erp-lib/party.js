// Port of erpnext/accounts/party.py essentials — pull party defaults
// (receivable/payable account, currency, price list, payment terms, taxes).
export async function getPartyDetails(frappe, { partyType, party, company, doctype }) {
  const partyDoc = await frappe.services.getDoc(partyType, party).catch(() => null);
  const companyDoc = company
    ? await frappe.services.getDoc('Company', company).catch(() => null)
    : null;
  if (!partyDoc) return {};

  const out = {
    [`${partyType === 'Customer' ? 'customer' : 'supplier'}_name`]:
      partyDoc.customer_name || partyDoc.supplier_name || partyDoc.name,
    currency: partyDoc.default_currency || companyDoc?.default_currency,
    price_list:
      partyType === 'Customer'
        ? partyDoc.default_price_list || companyDoc?.default_selling_price_list
        : partyDoc.default_price_list || companyDoc?.default_buying_price_list,
    payment_terms_template: partyDoc.payment_terms,
    tax_category: partyDoc.tax_category,
  };

  if (partyType === 'Customer') {
    out.debit_to =
      partyDoc.accounts?.find((a) => a.company === company)?.account ||
      companyDoc?.default_receivable_account;
    out.customer_group = partyDoc.customer_group;
    out.territory = partyDoc.territory;
  } else {
    out.credit_to =
      partyDoc.accounts?.find((a) => a.company === company)?.account ||
      companyDoc?.default_payable_account;
    out.supplier_group = partyDoc.supplier_group;
  }
  return out;
}
