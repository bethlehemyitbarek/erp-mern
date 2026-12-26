// Port of delivery_settings.py core (single).
async function validate(doc, frappe) {
  doc.send_shipping_confirmation = doc.send_shipping_confirmation ?? 0;
  doc.send_delivery_update = doc.send_delivery_update ?? 0;
}
export default { validate };
