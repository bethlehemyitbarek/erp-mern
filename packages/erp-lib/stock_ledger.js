// Port of erpnext/stock/stock_ledger.py — creates Stock Ledger Entries and
// updates the Bin (qty + valuation). Supports moving-average and FIFO queues
// stored on the SLE's stock_queue field like Frappe does.
const flt = (v, p = 4) => Number((parseFloat(v) || 0).toFixed(p));

/**
 * Post stock ledger entries.
 * @param frappe   context facade
 * @param voucher  {doctype, name, posting_date, posting_time, company}
 * @param items    [{item_code, warehouse, actual_qty, incoming_rate,
 *                  voucher_detail_no, stock_uom, serial_no, batch_no}]
 *   actual_qty > 0 → inward (rate set if incoming_rate given)
 *   actual_qty < 0 → outward (rate derived from valuation/FIFO)
 */
export async function makeSLEntries(frappe, voucher, items) {
  const posted = [];
  for (const it of items) {
    const bin = await getOrCreateBin(frappe, it.item_code, it.warehouse, voucher.company);
    const sle = await buildSLE(frappe, voucher, it, bin);
    await frappe.insert('Stock Ledger Entry', sle);
    await updateBin(frappe, bin, sle);
    posted.push(sle);
  }
  return posted;
}

async function buildSLE(frappe, voucher, it, bin) {
  const actualQty = flt(it.actual_qty);
  const qtyAfter = flt(flt(bin.actual_qty) + actualQty);

  let valuationRate = flt(bin.valuation_rate);
  let stockValue = flt(bin.stock_value);
  let stockQueue = parseQueue(bin.stock_queue);
  let incomingRate = flt(it.incoming_rate);
  let outgoingRate = 0;

  if (actualQty > 0) {
    if (!incomingRate) incomingRate = valuationRate || flt(it.valuation_rate) || 0;
    if (it.valuation_method === 'FIFO' || stockQueue.length) {
      stockQueue.push([actualQty, incomingRate]);
      stockValue = stockQueue.reduce((s, [q, r]) => s + q * r, 0);
      valuationRate = totalQty(stockQueue) ? flt(stockValue / totalQty(stockQueue)) : 0;
    } else {
      // moving average
      const newValue = stockValue + actualQty * incomingRate;
      stockValue = newValue;
      valuationRate = qtyAfter ? flt(newValue / qtyAfter) : 0;
    }
  } else {
    const outQty = Math.abs(actualQty);
    if (it.valuation_method === 'FIFO' || stockQueue.length) {
      let remaining = outQty;
      while (remaining > 0 && stockQueue.length) {
        const [q, r] = stockQueue[0];
        const take = Math.min(q, remaining);
        outgoingRate += take * r;
        stockQueue[0][0] = q - take;
        if (stockQueue[0][0] <= 0) stockQueue.shift();
        remaining -= take;
      }
      outgoingRate = outQty ? flt(outgoingRate / outQty) : 0;
      stockValue = stockQueue.reduce((s, [q, r]) => s + q * r, 0);
      valuationRate = totalQty(stockQueue) ? flt(stockValue / totalQty(stockQueue)) : valuationRate;
    } else {
      outgoingRate = it.outgoing_rate ?? valuationRate;
      stockValue = flt(stockValue + actualQty * outgoingRate);
    }
  }

  const stockValueDiff = flt(
    actualQty > 0 ? actualQty * incomingRate : actualQty * (outgoingRate || valuationRate)
  );

  return {
    doctype: 'Stock Ledger Entry',
    item_code: it.item_code,
    warehouse: it.warehouse,
    posting_date: voucher.posting_date,
    posting_time: voucher.posting_time,
    voucher_type: voucher.doctype,
    voucher_no: voucher.name,
    voucher_detail_no: it.voucher_detail_no || it.name,
    actual_qty: actualQty,
    incoming_rate: incomingRate,
    outgoing_rate: outgoingRate,
    stock_uom: it.stock_uom,
    serial_no: it.serial_no,
    batch_no: it.batch_no,
    qty_after_transaction: qtyAfter,
    valuation_rate: valuationRate,
    stock_value: stockValue,
    stock_value_difference: stockValueDiff,
    stock_queue: JSON.stringify(stockQueue),
    company: voucher.company,
    is_cancelled: 0,
    docstatus: 1,
    posting_datetime: new Date(),
  };
}

async function getOrCreateBin(frappe, itemCode, warehouse, company) {
  const existing = await frappe.db.getList('Bin', {
    filters: { item_code: itemCode, warehouse },
    limit: 1,
  });
  if (existing[0]) {
    return await frappe.getDoc('Bin', existing[0].name).catch(() => existing[0]);
  }
  const name = `${itemCode}@${warehouse}`;
  return { name, _id: name, item_code: itemCode, warehouse, company,
    actual_qty: 0, reserved_qty: 0, ordered_qty: 0, indented_qty: 0,
    planned_qty: 0, projected_qty: 0, valuation_rate: 0, stock_value: 0,
    stock_queue: '[]' };
}

async function updateBin(frappe, bin, sle) {
  bin.actual_qty = sle.qty_after_transaction;
  bin.valuation_rate = sle.valuation_rate;
  bin.stock_value = sle.stock_value;
  bin.stock_queue = sle.stock_queue;
  bin.projected_qty = flt(
    flt(bin.actual_qty) + flt(bin.ordered_qty) + flt(bin.indented_qty) +
    flt(bin.planned_qty) - flt(bin.reserved_qty));
  if (bin.save) {
    await bin.save();
  } else {
    const exists = await frappe.db.exists('Bin', bin.name || bin._id);
    if (exists) {
      await frappe.db.setValue('Bin', bin.name || bin._id, {
        actual_qty: bin.actual_qty, valuation_rate: bin.valuation_rate,
        stock_value: bin.stock_value, stock_queue: bin.stock_queue,
        projected_qty: bin.projected_qty,
      });
    } else {
      await frappe.insert('Bin', { ...bin, name: bin.name || bin._id });
    }
  }
}

export async function cancelSLEntries(frappe, voucher) {
  const sles = await frappe.db.getList('Stock Ledger Entry', {
    filters: { voucher_type: voucher.doctype, voucher_no: voucher.name, is_cancelled: 0 },
  });
  for (const sle of sles) {
    await frappe.db.setValue('Stock Ledger Entry', sle.name, { is_cancelled: 1 });
    // reverse the bin qty (full repost logic is handled by repost jobs)
    const bin = await frappe.db.getList('Bin', {
      filters: { item_code: sle.item_code, warehouse: sle.warehouse }, limit: 1 });
    if (bin[0]) {
      const newQty = flt(bin[0].actual_qty - sle.actual_qty);
      const newValue = flt(bin[0].stock_value - sle.stock_value_difference);
      await frappe.db.setValue('Bin', bin[0].name, {
        actual_qty: newQty,
        stock_value: newValue,
        valuation_rate: newQty ? flt(newValue / newQty) : 0,
        projected_qty: flt(bin[0].projected_qty - sle.actual_qty),
      });
    }
  }
  return sles.length;
}

export async function getStockBalance(frappe, itemCode, warehouse) {
  const bins = await frappe.db.getList('Bin', {
    filters: { item_code: itemCode, ...(warehouse ? { warehouse } : {}) },
    fields: ['actual_qty', 'stock_value', 'warehouse'],
  });
  return bins.reduce((s, b) => s + flt(b.actual_qty), 0);
}

function parseQueue(q) {
  if (!q) return [];
  try { return JSON.parse(q); } catch { return []; }
}
const totalQty = (q) => q.reduce((s, [qty]) => s + qty, 0);
