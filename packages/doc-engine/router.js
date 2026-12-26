// Generic Frappe-REST-compatible router for one DocType.
import express from 'express';
import { parseFilters } from './filters.js';
import { hasPermission, assertPerm } from './permissions.js';

export function buildDocRouter({ meta, model, controller, ctx }) {
  const router = express.Router();
  const dt = meta.name;

  // Frappe-compatible response envelope
  const ok = (res, data) => res.json({ data });
  const fail = (res, err) => {
    const status = err.status || 500;
    res.status(status).json({ exc_type: err.name, exception: err.message });
  };

  // ---- LIST ----  GET /api/resource/:doctype?filters=..&fields=..&order_by=
  router.get('/', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'read');
      const filters = parseFilters(req.query.filters);
      let q = model.find(filters);
      if (req.query.fields) {
        const fields = JSON.parse(req.query.fields).map((f) =>
          f === 'name' ? '_id' : f
        );
        q = q.select(fields.join(' '));
      }
      if (req.query.order_by) {
        const [f, dir] = req.query.order_by.split(' ');
        q = q.sort({ [f === 'name' ? '_id' : f]: dir === 'desc' ? -1 : 1 });
      }
      q = q
        .skip(parseInt(req.query.limit_start) || 0)
        .limit(parseInt(req.query.limit_page_length) || 20);
      const rows = await q.lean();
      for (const r of rows) {
        r.name = r._id;
        if (req.query.fields) delete r._id;
      }
      ok(res, rows);
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- CREATE ----  POST /api/resource/:doctype
  router.post('/', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'create');
      const doc = await ctx.insertDoc(dt, req.body, req.user);
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- META ---- (the desk UI needs this to render forms)
  router.get('/meta', (req, res) => {
    ok(res, meta);
  });

  // ---- GET ONE ----
  router.get('/:name', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'read');
      const doc = await model.findById(req.params.name).lean();
      if (!doc) {
        const e = new Error(`${dt} ${req.params.name} not found`);
        e.status = 404;
        throw e;
      }
      doc.name = doc._id;
      delete doc._id;
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- UPDATE ----
  router.put('/:name', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'write');
      const doc = await ctx.updateDoc(dt, req.params.name, req.body, req.user);
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- DELETE ----
  router.delete('/:name', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'delete');
      const doc = await model.findById(req.params.name);
      if (!doc) {
        const e = new Error(`${dt} ${req.params.name} not found`);
        e.status = 404;
        throw e;
      }
      if (doc.docstatus === 1) {
        const e = new Error('Cannot delete a submitted document. Cancel it first.');
        e.status = 400;
        throw e;
      }
      await controller?.onTrash?.(ctx.frappeFor(req.user), doc);
      await doc.deleteOne();
      res.json({ message: 'ok' });
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- SUBMIT / CANCEL (docstatus lifecycle) ----
  router.post('/:name/submit', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'submit');
      const doc = await ctx.submitDoc(dt, req.params.name, req.user);
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  router.post('/:name/cancel', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'cancel');
      const doc = await ctx.cancelDoc(dt, req.params.name, req.user);
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  // ---- AMEND ----
  router.post('/:name/amend', async (req, res) => {
    try {
      assertPerm(meta, req.user, 'amend');
      const doc = await ctx.amendDoc(dt, req.params.name, req.user);
      ok(res, doc);
    } catch (e) {
      fail(res, e);
    }
  });

  return router;
}
