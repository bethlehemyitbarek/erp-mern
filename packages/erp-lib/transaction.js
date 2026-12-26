// Port of erpnext/controllers/taxes_and_totals.py — the core pipeline:
// item values → exclusive/inclusive tax split → net totals → taxes → totals.
const flt = (v, p) => {
  const n = parseFloat(v) || 0;
  return p === undefined ? n : Number(n.toFixed(p));
};

export class TaxesAndTotals {
  constructor(doc) {
    this.doc = doc;
    this.items = doc.items || [];
  }

  calculate() {
    if (!this.items.length) return;
    this.calculateItemValues();
    this.initializeTaxes();
    this.determineExclusiveRate();
    this.calculateNetTotal();
    this.calculateTaxes();
    this.adjustGrandTotalForInclusiveTax();
    this.calculateTotals();
    this.calculateTotalNetWeight();
    this.calculateTotalQty();
  }

  // qty × rate, discount, margin — mirrors calculate_item_values
  calculateItemValues() {
    for (const item of this.items) {
      if (item.item_code && item.rate != null) {
        item.qty = flt(item.qty);
        item.rate = flt(item.rate);
        item.amount = flt(item.qty * item.rate, 2);

        if (item.discount_percentage) {
          const d = flt(item.discount_percentage);
          item.discount_amount = flt((item.amount * d) / 100, 2);
        }
        item.net_amount = flt(item.amount - flt(item.discount_amount), 2);
        item.net_rate = item.qty ? flt(item.net_amount / item.qty) : 0;

        item.base_rate = flt(item.rate * flt(this.doc.conversion_rate || 1), 2);
        item.base_amount = flt(item.amount * flt(this.doc.conversion_rate || 1), 2);
        item.base_net_rate = item.qty ? flt(item.net_amount * flt(this.doc.conversion_rate || 1) / item.qty) : 0;
        item.base_net_amount = flt(item.net_amount * flt(this.doc.conversion_rate || 1), 2);
      }
    }
  }

  // Parse each tax row: charge_type → how tax_amount is derived.
  initializeTaxes() {
    for (const tax of this.doc.taxes || []) {
      tax.item_wise_tax_detail = {};
      tax.tax_amount_after_discount_amount = 0;
      tax.base_tax_amount_after_discount = 0;
      if (['Actual', 'On Item Quantity'].includes(tax.charge_type)) {
        tax.current_net_total = 0;
      }
    }
  }

  // Inclusive ("included in print rate") taxes are stripped out of item rates.
  determineExclusiveRate() {
    const inclusive = (this.doc.taxes || []).filter(
      (t) => t.included_in_print_rate
    );
    if (!inclusive.length) {
      for (const item of this.items) {
        item.tax_rate = item.tax_rate ?? 0;
        item.tax_amount = 0;
      }
      return;
    }
    for (const item of this.items) {
      const itemTaxMap = getItemTaxMap(item);
      let cumRate = 0;
      for (const tax of inclusive) {
        const rate = itemTaxMap[tax.name] ?? flt(tax.rate);
        cumRate += rate;
        tax.item_wise_tax_detail[item.item_code || item.name] = [
          rate,
          flt((item.net_amount * rate) / (100 + cumRate), 2),
        ];
      }
      if (cumRate) {
        const exclusive = flt(item.net_amount / (1 + cumRate / 100), 2);
        item.tax_amount = flt(item.net_amount - exclusive, 2);
        item.net_amount = exclusive;
        item.net_rate = item.qty ? flt(exclusive / item.qty) : 0;
      }
    }
  }

  calculateNetTotal() {
    this.doc.net_total = 0;
    this.doc.base_net_total = 0;
    for (const item of this.items) {
      this.doc.net_total = flt(this.doc.net_total + flt(item.net_amount), 2);
      this.doc.base_net_total = flt(
        this.doc.base_net_total + flt(item.net_amount) * flt(this.doc.conversion_rate || 1), 2);
    }
    this.doc.total = flt(
      this.items.reduce((s, i) => s + flt(i.amount), 0), 2);
    this.doc.base_total = flt(this.doc.total * flt(this.doc.conversion_rate || 1), 2);
  }

  calculateTaxes() {
    this.doc.total_taxes_and_charges = 0;
    this.doc.base_total_taxes_and_charges = 0;
    const n = (this.doc.taxes || []).length;
    (this.doc.taxes || []).forEach((tax, i) => {
      if (tax.charge_type === 'Actual') {
        tax.current_net_total = flt(tax.tax_amount, 2);
      } else if (tax.charge_type === 'On Net Total') {
        tax.tax_amount = flt(
          (this.doc.net_total * flt(tax.rate)) / 100, 2);
        tax.current_net_total = this.doc.net_total;
      } else if (tax.charge_type === 'On Previous Row Amount' && i > 0) {
        const prev = this.doc.taxes[i - 1];
        tax.tax_amount = flt((flt(prev.tax_amount) * flt(tax.rate)) / 100, 2);
        tax.current_net_total = flt(prev.tax_amount);
      } else if (tax.charge_type === 'On Previous Row Total' && i > 0) {
        const prev = this.doc.taxes[i - 1];
        const base = flt(this.doc.net_total) +
          this.doc.taxes.slice(0, i).reduce((s, t) => s + flt(t.tax_amount), 0);
        tax.tax_amount = flt((base * flt(tax.rate)) / 100, 2);
        tax.current_net_total = base;
      } else if (tax.charge_type === 'On Item Quantity') {
        const totalQty = this.items.reduce((s, it) => s + flt(it.qty), 0);
        tax.tax_amount = flt(totalQty * flt(tax.rate), 2);
        tax.current_net_total = totalQty;
      }
      tax.tax_amount_after_discount_amount = tax.tax_amount;
      tax.base_tax_amount = flt(
        tax.tax_amount * flt(this.doc.conversion_rate || 1), 2);
      tax.total = flt(
        this.doc.net_total +
          this.doc.taxes.slice(0, i + 1).reduce((s, t) => s + flt(t.tax_amount), 0),
        2
      );
      this.doc.total_taxes_and_charges = flt(
        this.doc.total_taxes_and_charges + flt(tax.tax_amount), 2);
      this.doc.base_total_taxes_and_charges = flt(
        this.doc.base_total_taxes_and_charges + flt(tax.base_tax_amount), 2);
    });
  }

  // Inclusive taxes don't add to grand total (already inside item net).
  adjustGrandTotalForInclusiveTax() {
    const inclusive = (this.doc.taxes || []).filter(
      (t) => t.included_in_print_rate
    );
    if (!inclusive.length) return;
    for (const tax of inclusive) {
      this.doc.total_taxes_and_charges = flt(
        this.doc.total_taxes_and_charges - flt(tax.tax_amount), 2);
      this.doc.base_total_taxes_and_charges = flt(
        this.doc.base_total_taxes_and_charges - flt(tax.base_tax_amount), 2);
    }
  }

  calculateTotals() {
    this.doc.grand_total = flt(
      this.doc.net_total + this.doc.total_taxes_and_charges, 2);
    this.doc.base_grand_total = flt(
      this.doc.grand_total * flt(this.doc.conversion_rate || 1), 2);
    if (this.doc.rounding_adjustment !== undefined) {
      this.doc.rounded_total = flt(
        Math.round(this.doc.grand_total), 2);
      this.doc.rounding_adjustment = flt(
        this.doc.rounded_total - this.doc.grand_total, 2);
      this.doc.base_rounded_total = flt(
        Math.round(this.doc.base_grand_total), 2);
      this.doc.base_rounding_adjustment = flt(
        this.doc.base_rounded_total - this.doc.base_grand_total, 2);
    } else {
      this.doc.rounded_total = this.doc.grand_total;
      this.doc.base_rounded_total = this.doc.base_grand_total;
    }
    this.doc.outstanding_amount = this.doc.is_return
      ? -Math.abs(this.doc.grand_total)
      : this.doc.grand_total;
    this.doc.base_outstanding_amount = this.doc.base_grand_total;
  }

  calculateTotalNetWeight() {
    this.doc.total_net_weight = flt(
      this.items.reduce(
        (s, i) => s + flt(i.net_weight || 0) * flt(i.qty || 0), 0), 3);
  }

  calculateTotalQty() {
    this.doc.total_qty = flt(
      this.items.reduce((s, i) => s + Math.abs(flt(i.qty)), 0));
  }
}

// item_tax (JSON string on item rows): {tax_row_name: rate}
function getItemTaxMap(item) {
  if (!item.item_tax) return {};
  try {
    return typeof item.item_tax === 'string'
      ? JSON.parse(item.item_tax)
      : item.item_tax;
  } catch {
    return {};
  }
}

export function calculateTaxesAndTotals(doc) {
  new TaxesAndTotals(doc).calculate();
  return doc;
}
