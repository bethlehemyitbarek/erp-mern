// Port of payment_entry.py core: Receive/Pay/Internal Transfer, allocation
// against references, GL posting, outstanding updates on invoices.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.paid_amount = flt(doc.paid_amount);
  doc.received_amount = flt(doc.received_amount ?? doc.paid_amount);
  doc.total_allocated_amount = flt(
    (doc.references || []).reduce((s, r) => s + flt(r.allocated_amount), 0));
  doc.unallocated_amount = flt(doc.paid_amount - doc.total_allocated_amount);
  if (doc.payment_type === 'Internal Transfer') {
    doc.difference_amount = flt(doc.paid_amount - doc.received_amount);
  } else {
    doc.difference_amount = flt(
      doc.paid_amount - doc.total_allocated_amount - doc.unallocated_amount);
  }
  if (!doc.paid_from || !doc.paid_to) {
    frappe.throw('Paid From and Paid To accounts are mandatory');
  }
}

function getGLEntryList(doc) {
  const gl = [];
  const partyType = doc.party_type;
  const party = doc.party;

  if (doc.payment_type === 'Receive') {
    // DR paid_to (bank), CR paid_from (party receivable) — allocated + advance
    gl.push({
      account: doc.paid_to, debit: flt(doc.paid_amount), credit: 0,
      against: doc.paid_from, remarks: doc.remarks,
    });
    gl.push({
      account: doc.paid_from,
      party_type: partyType, party,
      debit: 0, credit: flt(doc.paid_amount),
      against: doc.paid_to,
      is_advance: 'Yes',
      remarks: doc.remarks,
    });
  } else if (doc.payment_type === 'Pay') {
    gl.push({
      account: doc.paid_from, party_type: partyType, party,
      debit: flt(doc.paid_amount), credit: 0,
      against: doc.paid_to, is_advance: 'Yes', remarks: doc.remarks,
    });
    gl.push({
      account: doc.paid_to, debit: 0, credit: flt(doc.paid_amount),
      against: doc.paid_from, remarks: doc.remarks,
    });
  } else {
    // Internal Transfer — bank to bank
    gl.push({ account: doc.paid_to, debit: flt(doc.received_amount), credit: 0, against: doc.paid_from });
    gl.push({ account: doc.paid_from, debit: 0, credit: flt(doc.paid_amount), against: doc.paid_to });
  }

  // Deduction/loss rows
  for (const d of doc.deductions || []) {
    if (!flt(d.amount)) continue;
    gl.push({
      account: d.account,
      debit: d.amount > 0 ? flt(d.amount) : 0,
      credit: d.amount < 0 ? flt(-d.amount) : 0,
      against: doc.paid_to, cost_center: d.cost_center,
    });
  }
  return gl.filter((e) => e.account && (e.debit || e.credit));
}

async function updateInvoiceOutstanding(doc, frappe, reverse = false) {
  const sign = reverse ? -1 : 1;
  for (const ref of doc.references || []) {
    if (!ref.reference_doctype || !ref.reference_name || !flt(ref.allocated_amount)) continue;
    if (!['Sales Invoice', 'Purchase Invoice'].includes(ref.reference_doctype)) continue;
    const inv = await frappe.services.getDoc(ref.reference_doctype, ref.reference_name).catch(() => null);
    if (!inv) continue;
    const newOut = flt(inv.outstanding_amount - sign * flt(ref.allocated_amount));
    const status = newOut <= 0 ? 'Paid'
      : newOut >= flt(inv.grand_total) ? 'Unpaid' : 'Partly Paid';
    await frappe.services.setValue(ref.reference_doctype, ref.reference_name, {
      outstanding_amount: newOut, status,
    });
  }
}

async function onSubmit(doc, frappe) {
  await makeGLEntries(frappe, getGLEntryList(doc), {
    doctype: 'Payment Entry', name: doc.name,
    posting_date: doc.posting_date, company: doc.company,
  });
  await updateInvoiceOutstanding(doc, frappe, false);
  doc.status = 'Submitted';
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Payment Entry', name: doc.name });
  await updateInvoiceOutstanding(doc, frappe, true);
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
