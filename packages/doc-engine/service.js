// Service bootstrap — the "Frappe app" equivalent. Each microservice calls
// createService() and gets models + REST routes for every DocType it owns,
// with the document lifecycle (validate → save → submit → cancel) wired to
// ported controller hooks.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import cookieParser from 'cookie-parser';
import { createModel } from './schema.js';
import { makeName } from './naming.js';
import { createContext } from './context.js';
import { buildDocRouter } from './router.js';
import { hasPermission } from './permissions.js';
import { requestId, rateLimiter } from './middlewares.js';
import { buildOpenApi } from './swagger.js';
import { errorHandler } from './utils.js';

// Load BKG-standard dirs from a service folder — every file found is live:
//   middlewares/*.middleware.js  → app.use() in filename order, before auth
//   health/liveness.js|readiness.js → /health/live, /health/ready
//   docs/swagger.js              → GET /api/docs.json (override or default build)
async function loadStandard(serviceDir) {
  const std = { middlewares: [], health: {}, swagger: null };
  if (!serviceDir || !fs.existsSync(serviceDir)) return std;
  const mwDir = path.join(serviceDir, 'middlewares');
  if (fs.existsSync(mwDir)) {
    for (const f of fs.readdirSync(mwDir).filter((f) => f.endsWith('.middleware.js')).sort()) {
      const mod = await import(pathToFileURL(path.resolve(mwDir, f)).href);
      // auto-mount only real 3-arg middleware; factories like role()/validate()
      // are exported for route-level use, not app.use()
      if (typeof mod.default === 'function' && mod.default.length >= 3) {
        std.middlewares.push({ file: f, mw: mod.default });
      }
    }
  }
  for (const [file, key] of [['liveness.js', 'live'], ['readiness.js', 'ready']]) {
    const p = path.join(serviceDir, 'health', file);
    if (fs.existsSync(p)) {
      const mod = await import(pathToFileURL(p).href);
      if (typeof mod.default === 'function') std.health[key] = mod.default;
    }
  }
  const sw = path.join(serviceDir, 'docs', 'swagger.js');
  if (fs.existsSync(sw)) std.swagger = (await import(pathToFileURL(sw).href)).default;
  return std;
}

export const toSlug = (dt) => dt.toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_');

export class Registry {
  constructor(connection, metas) {
    this.connection = connection;
    this.metas = metas; // Map<doctype, meta>
    this.models = new Map();
    for (const [dt, meta] of metas) {
      this.models.set(dt, createModel(connection, meta));
    }
  }
  meta(doctype) {
    return this.metas.get(doctype);
  }
  model(doctype) {
    return this.models.get(doctype);
  }
  makeName(doctype, doc) {
    return makeName(this.metas.get(doctype) || { name: doctype, autoname: 'hash' }, doc, this.connection);
  }
}

// ---- cross-service client -------------------------------------------------
// Internal calls authenticate with a service JWT so they run as a privileged
// system identity (like Frappe's internal frappe.get_doc which ignores perms).
export function createServiceClient(gatewayUrl, serviceName = 'service') {
  const token = jwt.sign(
    { sub: `Service:${serviceName}`, roles: ['Administrator'] },
    process.env.JWT_SECRET || 'dev-secret-change-me',
    { expiresIn: '12h' }
  );
  const call = async (method, p, body) => {
    const res = await fetch(`${gatewayUrl}${p}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) {
      const e = new Error(`remote call failed: ${method} ${p} → ${res.status}`);
      e.status = res.status;
      throw e;
    }
    return (await res.json()).data;
  };
  return {
    async getValue(doctype, name, fieldname) {
      const doc = await call('GET', `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`);
      return Array.isArray(fieldname) ? fieldname.map((f) => doc[f]) : doc?.[fieldname];
    },
    async setValue(doctype, name, fieldname, value) {
      return call('PUT', `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`,
        typeof fieldname === 'object' ? fieldname : { [fieldname]: value });
    },
    async getDoc(doctype, name) {
      return call('GET', `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`);
    },
    async getList(doctype, { filters = {}, fields, orderBy, limit } = {}) {
      const params = new URLSearchParams();
      if (Object.keys(filters).length) params.set('filters', JSON.stringify(filters));
      if (fields) params.set('fields', JSON.stringify(fields));
      if (orderBy) params.set('order_by', orderBy);
      if (limit) params.set('limit_page_length', limit);
      return call('GET', `/api/resource/${encodeURIComponent(doctype)}?${params}`);
    },
    async insert(doctype, values) {
      return call('POST', `/api/resource/${encodeURIComponent(doctype)}`, values);
    },
    async delete(doctype, name) {
      return call('DELETE', `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`);
    },
    async exists(doctype, name) {
      try {
        await call('GET', `/api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`);
        return true;
      } catch {
        return false;
      }
    },
    async count() { return 0; },
  };
}

// ---- doc lifecycle (port of frappe.model.document) ------------------------
export function createDocPipeline(registry, controllers, services) {
  const frappeFor = (user) => createContext({ registry, user, services });

  async function runHook(dt, hook, doc, user, ...args) {
    const ctrl = controllers.get(dt);
    if (ctrl?.[hook]) await ctrl[hook](doc, frappeFor(user), ...args);
  }

  function applyDefaults(meta, data, user) {
    const out = { ...data };
    for (const f of meta.fields || []) {
      if (out[f.fieldname] !== undefined) continue;
      const d = f.default;
      if (d === 'Today') out[f.fieldname] = new Date();
      else if (d === 'Now') out[f.fieldname] = new Date();
      else if (d === 'user' || d === '__user') out[f.fieldname] = user?.name;
      else if (d != null && d !== '') {
        out[f.fieldname] = isNaN(Number(d)) ? d : Number(d);
      }
      if (f.fieldtype === 'Check' && out[f.fieldname] === undefined) {
        out[f.fieldname] = 0;
      }
      // naming_series defaults to first option, like the Frappe form does
      if (f.fieldname === 'naming_series' && !out[f.fieldname]) {
        out[f.fieldname] = (f.options || '').split('\n').filter(Boolean)[0] || undefined;
      }
    }
    return out;
  }

  async function insertDoc(doctype, data, user = { name: 'Administrator', roles: ['Administrator'] }) {
    const meta = registry.meta(doctype);
    const model = registry.model(doctype);
    if (!model) throw Object.assign(new Error(`${doctype} not served by this service`), { status: 404 });
    let vals = applyDefaults(meta, data, user);
    const skipRequired = !!vals.__ignore_mandatory;
    delete vals.__ignore_mandatory;
    // Frappe semantics: always create in draft, then submit — never insert
    // straight into docstatus=1 on a submittable doctype.
    const wantsSubmit = meta.is_submittable && data.docstatus === 1;
    if (wantsSubmit) vals.docstatus = 0;
    const doc = new model(vals);
    if (skipRequired) doc.$locals.skipRequired = true;
    doc.owner = doc.owner || user.name;
    doc.modified_by = user.name;

    await runHook(doctype, 'beforeInsert', doc, user);
    // controller autoname (like Frappe's Document.autoname) may set doc.name
    const autonameCtrl = controllers.get(doctype);
    if (autonameCtrl?.autoname) {
      await autonameCtrl.autoname(doc, frappeFor(user));
    }
    doc._id = data.name || doc.name || (await registry.makeName(doctype, doc.toObject()));
    if (doc.name && doc.name !== doc._id) doc._id = doc.name;
    await runHook(doctype, 'validate', doc, user);
    await doc.save();
    await runHook(doctype, 'onUpdate', doc, user);
    if (wantsSubmit) return submitDoc(doctype, doc._id, user);
    return doc.toJSON();
  }

  async function updateDoc(doctype, name, data, user = { name: 'Administrator', roles: ['Administrator'] }) {
    const model = registry.model(doctype);
    const doc = await model.findById(name);
    if (!doc) throw Object.assign(new Error(`${doctype} ${name} not found`), { status: 404 });
    if (doc.docstatus === 1) {
      const meta = registry.meta(doctype);
      const allowed = (meta.fields || []).filter((f) => f.allow_on_submit).map((f) => f.fieldname);
      for (const k of Object.keys(data)) {
        if (!allowed.includes(k) && k !== 'docstatus' && k !== 'name') {
          throw Object.assign(
            new Error(`Cannot update ${k} after submit`),
            { status: 400 }
          );
        }
      }
      await runHook(doctype, 'onUpdateAfterSubmit', doc, user);
    }
    if (doc.docstatus === 2) {
      throw Object.assign(new Error('Cannot update a cancelled document'), { status: 400 });
    }
    Object.assign(doc, data);
    doc.modified_by = user.name;
    await runHook(doctype, 'validate', doc, user);
    await doc.save();
    await runHook(doctype, 'onUpdate', doc, user);
    return doc.toJSON();
  }

  async function submitDoc(doctype, name, user = { name: 'Administrator', roles: ['Administrator'] }) {
    const meta = registry.meta(doctype);
    if (!meta?.is_submittable) {
      throw Object.assign(new Error(`${doctype} is not submittable`), { status: 400 });
    }
    const model = registry.model(doctype);
    const doc = await model.findById(name);
    if (!doc) throw Object.assign(new Error(`${doctype} ${name} not found`), { status: 404 });
    if (doc.docstatus !== 0) {
      throw Object.assign(new Error(`Cannot submit docstatus ${doc.docstatus}`), { status: 400 });
    }
    await runHook(doctype, 'validate', doc, user);
    doc.docstatus = 1;
    doc.modified_by = user.name;
    await runHook(doctype, 'beforeSubmit', doc, user);
    await doc.save();
    await runHook(doctype, 'onSubmit', doc, user);
    return doc.toJSON();
  }

  async function cancelDoc(doctype, name, user = { name: 'Administrator', roles: ['Administrator'] }) {
    const model = registry.model(doctype);
    const doc = await model.findById(name);
    if (!doc) throw Object.assign(new Error(`${doctype} ${name} not found`), { status: 404 });
    if (doc.docstatus !== 1) {
      throw Object.assign(new Error('Only submitted documents can be cancelled'), { status: 400 });
    }
    doc.docstatus = 2;
    doc.modified_by = user.name;
    await runHook(doctype, 'onCancel', doc, user);
    await doc.save();
    return doc.toJSON();
  }

  async function amendDoc(doctype, name, user = { name: 'Administrator', roles: ['Administrator'] }) {
    const model = registry.model(doctype);
    const doc = await model.findById(name).lean();
    if (!doc || doc.docstatus !== 2) {
      throw Object.assign(new Error('Only cancelled documents can be amended'), { status: 400 });
    }
    delete doc._id;
    doc.docstatus = 0;
    doc.amended_from = name;
    return insertDoc(doctype, doc, user);
  }

  return { frappeFor, insertDoc, updateDoc, submitDoc, cancelDoc, amendDoc };
}

// ---- auth middleware ------------------------------------------------------
export function authMiddleware(secret) {
  return (req, _res, next) => {
    const header = req.headers.authorization || '';
    const token =
      header.replace(/^Bearer /i, '') || req.cookies?.sid || req.cookies?.token;
    if (token) {
      try {
        const payload = jwt.verify(token, secret);
        req.user = { name: payload.sub || payload.user, roles: payload.roles || [] };
      } catch {
        req.user = { name: 'Guest', roles: ['Guest'] };
      }
    } else {
      req.user = { name: 'Guest', roles: ['Guest'] };
    }
    next();
  };
}

// ---- the service factory ---------------------------------------------------
export async function createService({ name, port, doctypesDir, controllersDir, extraRoutes, serviceDir }) {
  const mongoUri =
    process.env.MONGO_URI || `mongodb://localhost:27017/erp_${name}`;
  const conn = mongoose.createConnection(mongoUri);
  await conn.asPromise();

  // load doctype metas
  const metas = new Map();
  if (doctypesDir && fs.existsSync(doctypesDir)) {
    for (const f of fs.readdirSync(doctypesDir).filter((f) => f.endsWith('.json'))) {
      const meta = JSON.parse(fs.readFileSync(path.join(doctypesDir, f), 'utf8'));
      metas.set(meta.name, meta);
    }
  }
  const registry = new Registry(conn, metas);

  // load ported controllers: controllers/<slug>.js → default export of hooks
  const controllers = new Map();
  if (controllersDir && fs.existsSync(controllersDir)) {
    for (const f of fs.readdirSync(controllersDir).filter((f) => f.endsWith('.js'))) {
      const mod = await import(pathToFileURL(path.resolve(controllersDir, f)).href);
      for (const [dt, meta] of metas) {
        if (toSlug(dt) === f.replace(/\.js$/, '')) {
          controllers.set(dt, mod.default || mod);
        }
      }
      // also allow registering by exported doctype name
      if (mod.doctype) controllers.set(mod.doctype, mod.default || mod);
    }
  }

  const services = createServiceClient(
    process.env.GATEWAY_URL || 'http://localhost:8000', name
  );
  const ctx = createDocPipeline(registry, controllers, services);

  const std = await loadStandard(serviceDir);

  const app = express();
  app.use(express.json({ limit: '50mb' }));
  app.use(cookieParser());
  // built-ins applied only when the service doesn't provide its own file
  const stdFiles = new Set(std.middlewares.map((m) => m.file));
  if (!stdFiles.has('requestId.middleware.js')) app.use(requestId());
  if (!stdFiles.has('rateLimiter.middleware.js')) app.use(rateLimiter());
  // service-owned middleware chain (middlewares/*.middleware.js, filename order)
  for (const { mw } of std.middlewares) app.use(mw);
  app.use(authMiddleware(process.env.JWT_SECRET || 'dev-secret-change-me'));

  app.get('/health', (_req, res) =>
    res.json({ service: name, status: 'ok', doctypes: metas.size })
  );
  // kubernetes-style probes — service files override the defaults when present
  app.get('/health/live', (std.health.live || ((_reg) => (_req, res) => res.json({ status: 'alive' })))(registry));
  app.get('/health/ready', (std.health.ready || ((reg) => (_req, res) => {
    const up = reg.connection.readyState === 1;
    res.status(up ? 200 : 503).json({ status: up ? 'ready' : 'not ready', mongo: reg.connection.readyState });
  }))(registry));
  app.get('/api/docs.json', (_req, res) =>
    res.json(std.swagger ? std.swagger(registry, name) : buildOpenApi(registry, name))
  );
  app.get('/manifest', (_req, res) =>
    res.json({ service: name, doctypes: [...metas.keys()] })
  );

  for (const [dt, meta] of metas) {
    const model = registry.model(dt);
    app.use(
      `/api/resource/${encodeURIComponent(dt)}`,
      buildDocRouter({ meta, model, controller: controllers.get(dt), ctx })
    );
    // unencoded alias for convenience
    app.use(
      `/api/resource/${dt}`,
      buildDocRouter({ meta, model, controller: controllers.get(dt), ctx })
    );
  }

  // whitelisted methods: controllers may export `methods = { 'path.to.fn': handler }`
  app.post('/api/method/:fn(*)', async (req, res) => {
    const fn = req.params.fn;
    try {
      for (const ctrl of controllers.values()) {
        if (ctrl.methods && typeof ctrl.methods[fn] === 'function') {
          const out = await ctrl.methods[fn](ctx.frappeFor(req.user), req.body);
          return res.json({ message: out });
        }
      }
      res.status(404).json({ exception: `method ${fn} not found` });
    } catch (e) {
      res.status(e.status || 500).json({ exception: e.message });
    }
  });

  if (extraRoutes) await extraRoutes(app, { registry, ctx, services });

  app.use(errorHandler);

  app.listen(port, () => {
    console.log(`[${name}] ${metas.size} doctypes on :${port}`);
  });
  return app;
}
