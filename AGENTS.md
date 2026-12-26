# ERPNext → MERN (microservices) port

A MERN-stack reimplementation of ERPNext + Frappe: MongoDB, Express, React, Node.
All 1039 DocTypes (erpnext + frappe + hrms) are live as Mongoose models + REST
endpoints, distributed across 18 domain microservices behind an API gateway.
528 controller files port the Python business logic — every standalone doctype
with real behaviour has a controller (accounts, stock, hr, payroll, buying,
selling, manufacturing, assets, crm, projects, support, maintenance, quality,
portal, integrations, setup, identity + core framework doctypes).

## Layout

- `packages/doc-engine/` — the Frappe-framework equivalent. Loads DocType JSONs
  → builds Mongoose models, naming series, role permissions, docstatus
  lifecycle (draft/submit/cancel/amend), Frappe-compatible REST + filters.
- `packages/erp-lib/` — ported ERPNext business logic: taxes/totals pipeline
  (`transaction.js`), GL posting (`gl.js`), stock ledger + Bin (`stock_ledger.js`),
  order status updater (`status.js`), party defaults (`party.js`).
- `services/<name>/` — one microservice per domain. `doctypes/*.json` = metadata
  (auto-copied by generator), `controllers/<doc_slug>.js` = ported Python
  controllers (hooks: `autoname`, `validate`, `onSubmit`, `onCancel`, `onUpdate`,
  `beforeInsert`, `onTrash`, `methods`).
- `services/gateway/` — routes `/api/resource/<DocType>` by `manifest.json`.
- `services/identity/` — JWT login (Frappe-compatible PBKDF2 hashes), User/Role/
  Has Role doctypes, seeds Administrator (admin/admin) + all roles.
- `frontend/` — React desk UI (generic DocList/DocForm driven by DocType meta).
- `tools/doctype-gen/` — regenerates service doctypes + manifest.json from
  `_reference/` clones.
- `tools/start-all.js` — boots all services; auto-spins in-memory Mongo if
  `MONGO_URI` unset.
- `tools/e2e-test.js` — smoke test (login → company/COA → invoice → GL → SLE).

## Run (dev)

```bash
npm install
npm run gen:doctypes   # after updating _reference clones
npm run start:all      # gateway :8000, services :8001-8018
npm run dev:frontend   # React UI :5173
node tools/e2e-test.js # verify pipeline
```

Login: `Administrator` / `admin` (set `ADMIN_PASSWORD`).

## Run (docker)

```bash
docker compose up --build   # mongo + 19 services + nginx frontend :5173
```

## REST API (Frappe-compatible)

- `POST /api/auth/login {usr, pwd}` → token
- `GET/POST /api/resource/<DocType>` — `filters`, `fields`, `order_by`,
  `limit_start`, `limit_page_length` all supported (Frappe format)
- `GET/PUT/DELETE /api/resource/<DocType>/<name>`
- `POST .../submit | .../cancel | .../amend`
- `GET /api/resource/<DocType>/meta` — raw DocType JSON
- `GET /api/manifest` — doctype → service map

## Porting new business logic

1. Read the Python in `_reference/erpnext/erpnext/<module>/doctype/<slug>/<slug>.py`
2. Write `services/<service>/controllers/<slug>.js` exporting hook functions
   `(doc, frappe)` where `doc` is the Mongoose doc and `frappe` is the facade
   (db.getValue/getList/insert/getDoc/setValue, services.*, throw, utils.flt).
3. Restart that service — no other wiring needed.

## Verified

`tools/e2e-test.js`: Company + COA + Item + Customer → Sales Invoice submit →
balanced GL entries → Purchase Receipt → SLE → Bin qty/valuation. PASSING.
