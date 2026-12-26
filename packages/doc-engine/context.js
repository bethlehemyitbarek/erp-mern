// A `frappe`-like facade handed to ported controllers so business logic reads
// the same way it does in Python: frappe.db.getValue, frappe.getDoc, etc.

export class ValidationError extends Error {
  constructor(msg) {
    super(msg);
    this.status = 400;
    this.isValidation = true;
  }
}

export function createContext({ registry, user, services }) {
  const db = {
    async getValue(doctype, name, fieldname) {
      const model = registry.model(doctype);
      if (!model) {
        // Cross-service doctype — fetch via gateway client
        return services.getValue(doctype, name, fieldname);
      }
      const doc = await model.findById(name).lean();
      if (!doc) return undefined;
      return Array.isArray(fieldname)
        ? fieldname.map((f) => doc[f])
        : doc[fieldname];
    },
    async getSingleValue(doctype, fieldname) {
      const model = registry.model(doctype);
      if (!model) return services.getValue(doctype, doctype, fieldname);
      const doc = await model.findById(doctype).lean();
      return doc?.[fieldname];
    },
    async setValue(doctype, name, fieldname, value) {
      const model = registry.model(doctype);
      if (!model) {
        return services.setValue(doctype, name, fieldname, value);
      }
      const $set =
        typeof fieldname === 'object' ? fieldname : { [fieldname]: value };
      $set.modified = new Date();
      return model.updateOne({ _id: name }, { $set });
    },
    async getList(doctype, { filters = {}, fields, orderBy, limit } = {}) {
      const model = registry.model(doctype);
      if (!model) return services.getList(doctype, { filters, fields, orderBy, limit });
      let q = model.find(filters);
      if (fields) q = q.select(fields.join(' '));
      if (orderBy) q = q.sort(orderBy);
      if (limit) q = q.limit(limit);
      return q.lean();
    },
    async count(doctype, filters = {}) {
      const model = registry.model(doctype);
      if (!model) return services.count(doctype, filters);
      return model.countDocuments(filters);
    },
    async exists(doctype, nameOrFilters) {
      const model = registry.model(doctype);
      if (!model) return services.exists(doctype, nameOrFilters);
      if (typeof nameOrFilters === 'string') {
        return !!(await model.exists({ _id: nameOrFilters }));
      }
      return !!(await model.exists(nameOrFilters));
    },
    async delete(doctype, name) {
      const model = registry.model(doctype);
      if (!model) return services.delete(doctype, name);
      return model.deleteOne({ _id: name });
    },
  };

  const frappe = {
    db,
    services,
    user: user?.name || 'Guest',
    session: { user: user?.name || 'Guest' },
    getRoles: () => user?.roles || ['Guest'],
    async getDoc(doctype, name) {
      const model = registry.model(doctype);
      if (!model) return services.getDoc(doctype, name);
      const doc = await model.findById(name);
      if (!doc) {
        const err = new Error(`${doctype} ${name} not found`);
        err.status = 404;
        throw err;
      }
      return doc;
    },
    newDoc(doctype, values = {}) {
      const model = registry.model(doctype);
      if (!model) {
        const err = new Error(`${doctype} is remote — use services.insert`);
        err.status = 400;
        throw err;
      }
      return new model(values);
    },
    async insert(doctype, values) {
      const model = registry.model(doctype);
      if (!model) return services.insert(doctype, values);
      const doc = new model(values);
      if (!doc._id) doc._id = await registry.makeName(doctype, values);
      return doc.save();
    },
    msgprint(msg) {
      console.log(`[msgprint] ${msg}`);
    },
    throw(msg) {
      throw new ValidationError(msg);
    },
    _(msg) {
      return msg; // translation passthrough
    },
    now: () => new Date(),
    utils: {
      flt: (v, p) => {
        const n = parseFloat(v) || 0;
        return p === undefined ? n : Number(n.toFixed(p));
      },
      cint: (v) => parseInt(v, 10) || 0,
      cstr: (v) => (v == null ? '' : String(v)),
      rounded: (v, p = 2) => Number((parseFloat(v) || 0).toFixed(p)),
    },
  };

  return frappe;
}
