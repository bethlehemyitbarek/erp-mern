// Builds a Mongoose model from a Frappe DocType JSON definition.
import mongoose from 'mongoose';
import { mapField, isLayoutField, isChildTable } from './fieldmap.js';

// Every Frappe document carries these standard meta columns. `name` is the
// primary key (a string like "SINV-2026-00001"), mapped to Mongo's _id.
const STANDARD_FIELDS = {
  owner: { type: String },
  creation: { type: Date },
  modified: { type: Date },
  modified_by: { type: String },
  docstatus: { type: Number, default: 0, index: true },
  idx: { type: Number, default: 0 },
  _user_tags: { type: String },
  _comments: { type: String },
  _assign: { type: String },
  _liked_by: { type: String },
};

// Fields that exist only on child-table rows.
const CHILD_META = {
  parent: { type: String, index: true },
  parentfield: { type: String },
  parenttype: { type: String },
};

export function buildSchema(doctypeMeta, modelRegistry) {
  const fields = {};
  const meta = { ...STANDARD_FIELDS };
  if (doctypeMeta.istable) Object.assign(meta, CHILD_META);

  const fieldDefs = {};
  for (const f of doctypeMeta.fields || []) {
    if (isLayoutField(f.fieldtype)) continue;
    if (isChildTable(f.fieldtype)) {
      // Resolve the child doctype lazily — children may be defined in any service.
      fieldDefs[f.fieldname] = [
        {
          type: mongoose.Schema.Types.Mixed,
          default: [],
        },
      ];
      continue;
    }
    fieldDefs[f.fieldname] = {
      ...mapField(f),
      // required — but bypassable per-doc via $locals.skipRequired
      // (equivalent to frappe.insert(ignore_mandatory=True))
      required:
        f.reqd && !f.allow_on_submit
          ? [function () {
              return !(this.$locals && this.$locals.skipRequired);
            }, `${f.label || f.fieldname} is required`]
          : false,
    };
    if (f.unique) fieldDefs[f.fieldname].unique = true;
    if (f.search_index || f.in_standard_filter) {
      fieldDefs[f.fieldname].index = true;
    }
    if (f.default !== undefined && f.default !== null && f.default !== '') {
      // Only literal defaults — expressions like "Today" are applied in hooks.
      const def = { ...mapField(f) }.type;
      if (def === Number && !isNaN(Number(f.default))) {
        fieldDefs[f.fieldname].default = Number(f.default);
      } else if (def === String) {
        fieldDefs[f.fieldname].default = f.default;
      }
    }
  }

  const schema = new mongoose.Schema(
    { _id: { type: String }, ...meta, ...fieldDefs },
    {
      collection: collectionName(doctypeMeta.name),
      minimize: false,
      strict: false, // DocTypes are extensible (custom fields), like Frappe
      timestamps: false,
      versionKey: false,
      toJSON: { virtuals: true, transform: docToJSON },
      toObject: { virtuals: true, transform: docToJSON },
    }
  );

  schema.virtual('name').get(function () {
    return this._id;
  });
  schema.virtual('name').set(function (v) {
    this._id = v;
  });

  // Frappe `modified` tracking
  schema.pre('save', function (next) {
    this.modified = new Date();
    if (this.isNew && !this.creation) this.creation = this.modified;
    next();
  });

  schema.index({ modified: -1 });
  schema.index({ owner: 1 });
  return schema;
}

export function collectionName(doctype) {
  return 'tab' + doctype.replace(/\s+/g, ' ');
}

// Serialize like Frappe: expose `name`, hide `_id`/`__v`.
function docToJSON(doc, ret) {
  ret.name = ret._id;
  delete ret._id;
  delete ret.id;
  return ret;
}

export function createModel(connection, doctypeMeta) {
  const name = doctypeMeta.name;
  if (connection.models[name]) return connection.models[name];
  const schema = buildSchema(doctypeMeta);
  return connection.model(name, schema);
}
