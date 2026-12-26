// Port of opportunity.py core: party linkage (Lead/Customer), status rules.
import { calculateTaxesAndTotals, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.party_name) frappe.throw('Opportunity requires a party (Lead/Customer)');
  doc.opportunity_type = doc.opportunity_type || 'Sales';
  doc.status = doc.status || 'Open';
  doc.probability = doc.probability ?? 0;
  if (doc.items?.length) {
    calculateTaxesAndTotals(doc);
  }
}

export default { validate };
