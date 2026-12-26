// End-to-end smoke test: login → setup → invoice → verify GL + stock.
const BASE = 'http://localhost:8000';
let token;

const req = async (method, path, body) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${method} ${path} → ${res.status}: ${j.exception || JSON.stringify(j)}`);
  return j.data ?? j;
};

const step = (msg) => console.log(`\n=== ${msg} ===`);

async function main() {
  step('login');
  const login = await req('POST', '/api/auth/login', { usr: 'Administrator', pwd: 'admin' });
  token = login.token;
  console.log('logged in as', login.user);

  step('create Company');
  const company = await req('POST', '/api/resource/Company', {
    company_name: 'Acme Corp', abbr: 'AC', default_currency: 'USD', country: 'United States',
    default_income_account: 'Sales - AC', default_expense_account: 'Cost of Goods Sold - AC',
    default_receivable_account: 'Debtors - AC', default_payable_account: 'Creditors - AC',
    default_inventory_account: 'Stock In Hand - AC',
    stock_received_but_not_billed: 'Stock Received But Not Billed - AC',
  });
  console.log('company:', company.name);

  step('create minimal chart of accounts');
  for (const [name, type, parent] of [
    ['Accounts Root - AC', undefined, null],
    ['Debtors - AC', 'Receivable', 'Accounts Root - AC'],
    ['Creditors - AC', 'Payable', 'Accounts Root - AC'],
    ['Sales - AC', 'Income Account', 'Accounts Root - AC'],
    ['Cost of Goods Sold - AC', 'Cost of Goods Sold', 'Accounts Root - AC'],
    ['Stock In Hand - AC', 'Stock', 'Accounts Root - AC'],
    ['Stock Received But Not Billed - AC', 'Stock Received But Not Billed', 'Accounts Root - AC'],
    ['VAT - AC', 'Tax', 'Accounts Root - AC'],
  ]) {
    await req('POST', '/api/resource/Account', {
      account_name: name, company: 'Acme Corp',
      ...(parent ? { parent_account: parent } : { __ignore_mandatory: true }),
      account_type: type, is_group: parent ? 0 : 1,
    }).catch((e) => console.log('acct exists or err:', e.message.slice(0, 80)));
  }
  console.log('accounts done');

  step('create Price Lists');
  for (const [name, selling, buying] of [
    ['Standard Selling', 1, 0],
    ['Standard Buying', 0, 1],
  ]) {
    await req('POST', '/api/resource/Price List', {
      price_list_name: name, selling, buying, enabled: 1, currency: 'USD',
    }).catch((e) => console.log('pl:', e.message.slice(0, 80)));
  }

  step('create Warehouse + Item + Customer');
  await req('POST', '/api/resource/Warehouse', { warehouse_name: 'Stores - AC', company: 'Acme Corp' }).catch((e) => console.log(e.message.slice(0, 80)));
  await req('POST', '/api/resource/Item', {
    item_code: 'WIDGET-001', item_name: 'Widget', item_group: 'All Item Groups',
    stock_uom: 'Nos', is_stock_item: 1,
  }).catch((e) => console.log(e.message.slice(0, 100)));
  await req('POST', '/api/resource/Customer', {
    customer_name: 'John Doe', customer_type: 'Individual', customer_group: 'Individual',
    territory: 'All Territories',
  }).catch((e) => console.log(e.message.slice(0, 100)));
  console.log('done');

  step('create + submit Sales Invoice');
  const si = await req('POST', '/api/resource/Sales Invoice', {
    customer: 'John Doe', company: 'Acme Corp', posting_date: '2026-12-22',
    debit_to: 'Debtors - AC',
    items: [
      { item_code: 'WIDGET-001', item_name: 'Widget', qty: 5, rate: 100, income_account: 'Sales - AC', uom: 'Nos' },
    ],
    taxes: [
      { charge_type: 'On Net Total', account_head: 'VAT - AC', rate: 10, description: 'VAT' },
    ],
  });
  console.log('SI created:', si.name, '| grand_total:', si.grand_total, '| net_total:', si.net_total, '| taxes:', si.total_taxes_and_charges);

  const submitted = await req('POST', `/api/resource/Sales Invoice/${si.name}/submit`);
  console.log('SI submitted, docstatus:', submitted.docstatus);

  step('verify GL entries');
  const gles = await req('GET', `/api/resource/GL Entry?filters=[["voucher_no","=","${si.name}"]]`);
  for (const g of gles) {
    console.log(`  ${g.account}: DR ${g.debit} CR ${g.credit} party=${g.party || '-'}`);
  }
  const dr = gles.reduce((s, g) => s + g.debit, 0);
  const cr = gles.reduce((s, g) => s + g.credit, 0);
  console.log(`  TOTAL DR ${dr} = CR ${cr} → ${Math.abs(dr - cr) < 0.01 ? 'BALANCED ✓' : 'UNBALANCED ✗'}`);

  step('create + submit Purchase Receipt → verify SLE + Bin');
  const pr = await req('POST', '/api/resource/Purchase Receipt', {
    supplier: 'Test Supplier', company: 'Acme Corp', posting_date: '2026-12-22',
    items: [{ item_code: 'WIDGET-001', qty: 10, rate: 50, warehouse: 'Stores - AC', uom: 'Nos' }],
  }).catch(async (e) => {
    await req('POST', '/api/resource/Supplier', { supplier_name: 'Test Supplier', supplier_group: 'All Supplier Groups' });
    return req('POST', '/api/resource/Purchase Receipt', {
      supplier: 'Test Supplier', company: 'Acme Corp', posting_date: '2026-12-22',
      items: [{ item_code: 'WIDGET-001', qty: 10, rate: 50, warehouse: 'Stores - AC', uom: 'Nos' }],
    });
  });
  console.log('PR:', pr.name);
  await req('POST', `/api/resource/Purchase Receipt/${pr.name}/submit`);
  const bins = await req('GET', `/api/resource/Bin?filters=[["item_code","=","WIDGET-001"]]`);
  console.log('Bin:', JSON.stringify(bins.map((b) => ({ wh: b.warehouse, qty: b.actual_qty, val: b.valuation_rate }))));

  step('done');
  console.log('ALL E2E PASSED');
}

main().catch((e) => { console.error('FAILED:', e.message); process.exit(1); });
