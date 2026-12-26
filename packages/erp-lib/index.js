export { TaxesAndTotals, calculateTaxesAndTotals } from './transaction.js';
export { makeGLEntries, cancelGLEntries, getAccountBalance, getPartyBalance } from './gl.js';
export { makeSLEntries, cancelSLEntries, getStockBalance } from './stock_ledger.js';
export { updateOrderProgress } from './status.js';
export { getPartyDetails } from './party.js';

export const flt = (v, p = 2) => Number((parseFloat(v) || 0).toFixed(p));
export const cint = (v) => parseInt(v, 10) || 0;
