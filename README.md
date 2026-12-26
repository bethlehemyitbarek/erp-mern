# erp-mern

**ERPNext reimplemented on the MERN stack — 18 domain microservices, one API gateway, React desk UI.**

A MongoDB / Express / React / Node port of ERPNext + Frappe. All **1039 DocTypes**
(erpnext + frappe + hrms) are live as Mongoose models with REST endpoints,
distributed across domain microservices. **528 controller files** port the
original Python business logic — accounting, stock, HR, payroll, buying,
selling, manufacturing, assets, CRM, projects, support, maintenance, quality,
portal, integrations, setup and identity.

## Architecture

```
┌─────────────┐
│  React UI   │  services/frontend  (:5173)
└──────┬──────┘
       │
┌──────▼──────┐
│   Gateway   │  services/gateway   (:8000) — routes /api/resource/<DocType>
└──────┬──────┘  via manifest.json
       │
┌──────▼───────────────────────────────────────────────┐
│  18 domain services  (:8001–8018)                     │
│  accounts · stock · selling · buying · hr · payroll · │
│  manufacturing · assets · crm · projects · support ·  │
│  maintenance · quality · portal · integrations ·      │
│  setup · identity · core                              │
└──────┬───────────────────────────────────────────────┘
       │
┌──────▼──────┐
│   MongoDB   │
└─────────────┘
```

- **`packages/doc-engine/`** — the Frappe-framework equivalent. Loads DocType
  JSON → Mongoose models, naming series, role permissions, docstatus lifecycle
  (draft/submit/cancel/amend), Frappe-compatible REST + filters.
- **`packages/erp-lib/`** — ported business logic: taxes/totals pipeline,
  GL posting, stock ledger + Bin, order status updater, party defaults.
- **`services/<name>/`** — one microservice per domain. `doctypes/*.json` =
  metadata; `controllers/<doc_slug>.js` = ported controllers (hooks:
  `autoname`, `validate`, `onSubmit`, `onCancel`, `onUpdate`, `beforeInsert`,
  `onTrash`, `methods`).
- **`frontend/`** — React desk UI (generic DocList/DocForm driven by DocType meta).
- **`tools/`** — doctype generator, start-all orchestrator, e2e smoke test.

## Quick start

```bash
npm install
npm run start:all        # gateway :8000, services :8001-8018
npm run dev:frontend     # React UI :5173
node tools/e2e-test.js   # verify pipeline
```

Login: `Administrator` / `admin` (override with `ADMIN_PASSWORD`).

No MongoDB? `tools/start-all.js` auto-spins an in-memory Mongo if `MONGO_URI`
is unset — clone and run.

## Docker

```bash
docker compose up --build   # mongo + 19 services + nginx frontend :5173
```

## API (Frappe-compatible)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/login` | `{usr, pwd}` → token |
| GET/POST | `/api/resource/<DocType>` | list / create — `filters`, `fields`, `order_by`, `limit_start`, `limit_page_length` |
| GET/PUT/DELETE | `/api/resource/<DocType>/<name>` | read / update / delete |
| POST | `/api/resource/<DocType>/<name>/submit` · `/cancel` · `/amend` | docstatus lifecycle |
| GET | `/api/resource/<DocType>/meta` | raw DocType JSON |
| GET | `/api/manifest` | doctype → service map |

## Verified

`tools/e2e-test.js`: Company + COA + Item + Customer → Sales Invoice submit →
balanced GL entries → Purchase Receipt → Stock Ledger Entry → Bin
qty/valuation. **Passing.**

## Contributing / porting new logic

1. Read the Python in `erpnext/<module>/doctype/<slug>/<slug>.py` (upstream repo)
2. Write `services/<service>/controllers/<slug>.js` exporting hooks
   `(doc, frappe)` — `doc` is the Mongoose doc, `frappe` is the facade
   (`db.getValue/getList/insert/getDoc/setValue`, `services.*`, `throw`,
   `utils.flt`).
3. Restart that service — no other wiring needed.

## License

[GPL v3](LICENSE) — consistent with the ERPNext/Frappe codebase this ports.
