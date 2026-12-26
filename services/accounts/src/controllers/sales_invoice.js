// Port of erpnext/accounts/doctype/sales_invoice/sales_invoice.py (core path):
// validate → taxes/totals → GL entries on submit (+SLE if update_stock) →
// reverse on cancel → outstanding/status upkeep.
import { calculateTaxesAndTotals, makeGLEntries, cancelGLEntries, makeSLEntries, cancelSLEntries, getPartyDetails, flt } from '@erp/erp-lib';

async function setMissingValues(doc, frappe) {
  const companyDoc = doc.company
    ? await frappe.services.getDoc('Company', doc.company).catch(() => null)
    : null;
  const settings = await frappe.services
    .getDoc('Selling Settings', 'Selling Settings').catch(() => null);

  if (doc.customer && !doc.debit_to) {
    const details = await getPartyDetails(frappe, {
      partyType: 'Customer', party: doc.customer, company: doc.company,
    });
    doc.debit_to = doc.debit_to || details.debit_to;
    doc.customer_name = doc.customer_name || details.customer_name;
    doc.price_list_currency = doc.price_list_currency || details.currency;
    doc.selling_price_list = doc.selling_price_list || details.price_list;
  }
  doc.naming_series = doc.naming_series || 'ACC-SINV-.YYYY.-';
  doc.selling_price_list =
    doc.selling_price_list || settings?.selling_price_list || 'Standard Selling';
  doc.currency = doc.currency || companyDoc?.default_currency || 'USD';
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  doc.price_list_currency =
    doc.price_list_currency || companyDoc?.default_currency || doc.currency;
  doc.plc_conversion_rate = flt(doc.plc_conversion_rate || doc.conversion_rate || 1);
  for (const item of doc.items || []) {
    if (!item.income_account && companyDoc) {
      item.income_account = companyDoc.default_income_account;
      item.cost_center = item.cost_center || companyDoc.cost_center;
    }
    item.stock_uom = item.stock_uom || item.uom;
    item.conversion_factor = flt(item.conversion_factor || 1);
    item.stock_qty = flt(item.stock_qty ?? flt(item.qty) * item.conversion_factor);
  }
}

function getGLEntryList(doc) {
  const gl = [];
  const sign = doc.is_return ? -1 : 1;

  // Debit — receivable account, party-tagged
  gl.push({
    account: doc.debit_to,
    party_type: 'Customer',
    party: doc.customer,
    debit: flt(sign * doc.grand_total),
    credit: 0,
    against: doc.against_income_account || incomeAccountString(doc),
    remarks: doc.remarks,
    cost_center: doc.cost_center,
  });

  // Credit — income accounts grouped by account head
  const income = {};
  for (const item of doc.items || []) {
    const acc = item.income_account || doc.income_account;
    income[acc] = flt((income[acc] || 0) + sign * flt(item.net_amount));
  }
  for (const [account, amount] of Object.entries(income)) {
    gl.push({
      account,
      debit: 0,
      credit: flt(amount),
      against: doc.customer,
      cost_center: doc.cost_center,
      remarks: doc.remarks,
    });
  }

  // Credit/Debit — tax & charges accounts
  for (const tax of doc.taxes || []) {
    const amount = flt(sign * tax.tax_amount);
    if (!amount) continue;
    gl.push({
      account: tax.account_head,
      debit: amount < 0 ? flt(-amount) : 0,
      credit: amount > 0 ? flt(amount) : 0,
      against: doc.customer,
      cost_center: tax.cost_center || doc.cost_center,
      remarks: doc.remarks,
    });
  }

  // POS payments — settle immediately against the receivable
  for (const p of doc.payments || []) {
    if (flt(p.amount) && p.account) {
      gl.push({
        account: p.account,
        debit: flt(sign * p.amount),
        credit: 0,
        against: doc.debit_to,
        remarks: `POS payment via ${p.mode_of_payment}`,
      });
      gl.push({
        account: doc.debit_to,
        party_type: 'Customer',
        party: doc.customer,
        debit: 0,
        credit: flt(sign * p.amount),
        against: p.account,
        remarks: `POS payment via ${p.mode_of_payment}`,
      });
    }
  }

  // Rounding / write-off adjustments go to write_off_account if present
  if (flt(doc.rounding_adjustment) && doc.write_off_account) {
    const adj = flt(sign * doc.rounding_adjustment);
    gl.push({
      account: doc.write_off_account,
      debit: adj < 0 ? flt(-adj) : 0,
      credit: adj > 0 ? flt(adj) : 0,
      against: doc.customer,
      remarks: 'Rounding adjustment',
    });
  }

  return gl.filter((e) => e.account && (e.debit || e.credit));
}

function incomeAccountString(doc) {
  return [...new Set((doc.items || []).map((i) => i.income_account).filter(Boolean))].join(', ');
}

async function validate(doc, frappe) {
  await setMissingValues(doc, frappe);
  if (!doc.debit_to) {
    frappe.throw('Debit To account is mandatory for Sales Invoice');
  }
  if (!(doc.items || []).length) {
    frappe.throw('Sales Invoice requires at least one item row');
  }
  doc.posting_date = doc.posting_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
  doc.outstanding_amount = doc.is_return
    ? -Math.abs(flt(doc.grand_total))
    : flt(doc.grand_total);
  doc.against_income_account = incomeAccountString(doc);
}

async function onSubmit(doc, frappe) {
  const gl = getGLEntryList(doc);
  await makeGLEntries(frappe, gl, {
    doctype: 'Sales Invoice', name: doc.name,
    posting_date: doc.posting_date, company: doc.company,
  });

  // update_stock → SLEs + stock GL (COGS vs stock in hand)
  if (doc.update_stock) {
    const sleItems = [];
    let cogsTotal = 0;
    for (const item of doc.items || []) {
      if (!item.warehouse) continue;
      sleItems.push({
        item_code: item.item_code,
        warehouse: item.warehouse,
        actual_qty: -flt(item.stock_qty || item.qty),
        stock_uom: item.stock_uom || item.uom,
        voucher_detail_no: item.name,
      });
    }
    const sles = await makeSLEntries(frappe, doc, sleItems);
    cogsTotal = sles.reduce((s, e) => s + Math.abs(flt(e.stock_value_difference)), 0);
    if (cogsTotal) {
      const companyDoc = await frappe.services.getDoc('Company', doc.company).catch(() => null);
      const cogs = companyDoc?.default_expense_account;
      const stockAcc = companyDoc?.default_inventory_account;
      if (cogs && stockAcc) {
        const sign = doc.is_return ? -1 : 1;
        await makeGLEntries(frappe, [
          { account: cogs, debit: flt(sign * cogsTotal), credit: 0, against: stockAcc, remarks: 'Cost of goods sold' },
          { account: stockAcc, debit: 0, credit: flt(sign * cogsTotal), against: cogs, remarks: 'Stock delivered' },
        ], { doctype: 'Sales Invoice', name: doc.name, posting_date: doc.posting_date, company: doc.company });
      }
    }
  }

  doc.status = doc.is_return ? 'Return' : flt(doc.outstanding_amount) <= 0 ? 'Paid' : 'Unpaid';
}

async function onCancel(doc, frappe) {
  await cancelGLEntries(frappe, { doctype: 'Sales Invoice', name: doc.name });
  if (doc.update_stock) {
    await cancelSLEntries(frappe, { doctype: 'Sales Invoice', name: doc.name });
  }
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
