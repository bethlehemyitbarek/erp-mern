// Port of erpnext/controllers/status_updater.py (simplified): maintains
// per_delivered / per_billed / per_returned and status on linked orders.
const flt = (v, p = 2) => Number((parseFloat(v) || 0).toFixed(p));

/**
 * After a Delivery Note / Sales Invoice / Purchase Receipt posts, recompute
 * the linked order's completion percentages.
 * @param frappe    facade
 * @param orderDt   "Sales Order" | "Purchase Order"
 * @param orderName linked order name
 * @param linkField item-row field matching order rows (e.g. "so_detail")
 * @param qtyField  e.g. "delivered_qty" | "billed_qty" | "received_qty"
 */
export async function updateOrderProgress(frappe, orderDt, orderName, qtyField) {
  const order = await frappe.services.getDoc(orderDt, orderName).catch(() => null);
  if (!order) return null;

  // sum delivered/billed qty per order item across all docs linking to it
  const childField = orderDt === 'Sales Order' ? 'sales_order' : 'purchase_order';
  for (const field of [qtyField]) {
    let totalQty = 0, doneQty = 0;
    for (const item of order.items || []) {
      totalQty += flt(item.qty);
      doneQty += flt(item[field]);
    }
    const pct = totalQty ? flt((doneQty / totalQty) * 100, 2) : 0;
    const patch = {};
    if (field === 'delivered_qty') patch.per_delivered = Math.min(100, pct);
    if (field === 'billed_qty') patch.per_billed = Math.min(100, pct);
    if (field === 'received_qty') patch.per_received = Math.min(100, pct);
    if (field === 'returned_qty') patch.per_returned = Math.min(100, pct);

    // status like Frappe's update_billing_status / update_delivery_status
    const perBilled = patch.per_billed ?? order.per_billed ?? 0;
    const perDelivered = patch.per_delivered ?? patch.per_received ?? order.per_delivered ?? 0;
    let status = order.status;
    if (perBilled >= 100 && perDelivered >= 100) status = 'Completed';
    else if (perDelivered >= 100) status = 'To Bill';
    else if (perBilled >= 100) status = 'To Deliver';
    else if (perBilled > 0 || perDelivered > 0) {
      status = orderDt === 'Sales Order' ? 'To Deliver and Bill' : 'To Receive and Bill';
    }
    patch.status = status;
    await frappe.services.setValue(orderDt, orderName, patch);
    return patch;
  }
  return null;
}
