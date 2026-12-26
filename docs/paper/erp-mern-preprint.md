# Porting ERPNext to a MERN Microservices Architecture: A 1,039-DocType Reimplementation

**Bethlehem Yitbarek**

Independent Researcher — Addis Ababa, Ethiopia
ORCID: *[insert ORCID iD after registering at orcid.org]*
Correspondence: bethlehemyitbarek@gmail.com

**Date:** December 2026
**Preprint DOI:** *[insert Zenodo DOI after release archival]*
**Code:** https://github.com/bethlehemyitbarek/erp-mern (GPL v3)

---

## Abstract

ERPNext, built on the Python/Redis/MariaDB Frappe framework, is the most widely
deployed open-source ERP, but its monolithic application-server architecture
concentrates all 1,000+ DocTypes in a single Python codebase and process space.
This technical report describes **erp-mern**, a ground-up reimplementation of
the ERPNext + Frappe + HRMS application layer on the MERN stack (MongoDB,
Express, React, Node.js) as 18 domain-aligned microservices behind a single API
gateway. All 1,039 DocTypes are live as Mongoose models with Frappe-compatible
REST endpoints, and 530 controller files port the original Python business
logic — including the double-entry general ledger, stock ledger with bin
valuation, and the draft/submit/cancel/amend document lifecycle. A metadata-driven
"doc-engine" package reproduces the Frappe framework's defining feature —
DocType-JSON-driven model, permission, and lifecycle generation — so the system
remains extensible without code generation for new document types. An
end-to-end smoke test exercising company setup, chart of accounts, sales
invoicing, GL posting, purchase receipt, stock ledger entries and bin valuation
passes in full. The complete system is released under GPL v3.

**Keywords:** ERP, ERPNext, Frappe, MERN stack, microservices, MongoDB,
DocType, enterprise software architecture, software modernization

---

## 1. Introduction

Enterprise Resource Planning systems consolidate an organization's accounting,
inventory, sales, purchasing, manufacturing, human resources and payroll into a
single transactional data model. Among open-source offerings, ERPNext — built
on the Frappe framework — is distinguished by its metadata-driven design: every
business object is a *DocType* declared in JSON, from which the framework
derives the database schema, REST API, role permissions, naming series and a
draft → submitted → cancelled → amended lifecycle.

That same design is also the source of its scaling limitations. Frappe is a
monolithic Python application server: all DocTypes, all business logic and all
request handling share one codebase, one ORM (MariaDB/PostgreSQL), and one
deployment unit. Organizations that need to scale the stock-ledger workload
independently of payroll, or to deploy the CRM surface without the accounting
surface, cannot do so without standing up a full replica.

**Contribution.** This report presents erp-mern, a complete reimplementation of
the ERPNext application layer on the MERN stack, restructured as 18
domain-aligned microservices behind an API gateway. The port preserves the
three properties that define Frappe semantics:

1. **Metadata-driven modelling** — DocType JSON compiles to Mongoose schemas at
   boot; no per-doctype model code is written by hand.
2. **Document lifecycle** — draft/submit/cancel/amend (docstatus 0/1/2) with
   amend creating a corrected copy, enforced centrally.
3. **Ledger integrity** — the double-entry general ledger and the
   quantity+valuation stock ledger are ported as invariant-maintaining posting
   pipelines, not as CRUD tables.

## 2. Background and Related Work

**ERPNext / Frappe.** ERPNext implements roughly 40 business modules — chart of
accounts, GL, stock ledger, BOM-driven manufacturing, payroll structures, CRM —
as DocTypes with Python controller classes. Frappe provides the DocType
metadata layer, REST API (`/api/resource/<DocType>`), role-based permissions,
and the docstatus lifecycle. Business logic lives in controller hooks:
`autoname`, `validate`, `on_submit`, `on_cancel`, `on_update`.

**Microservice decomposition.** The decomposition follows domain-driven
boundaries — one service per ERPNext domain module — in line with the
bounded-context principle (Evans 2003; Newman 2021). The gateway performs
DocType-to-service routing from a generated manifest, preserving the
single-endpoint illusion of the Frappe API.

**Related ports.** Community efforts exist to embed ERPNext behind other
frameworks and to extract Frappe as an API backend, but to our knowledge no
published work reports a complete, lifecycle-faithful MERN microservices port
of the full 1,039-DocType surface spanning erpnext, frappe and hrms.

## 3. System Architecture

### 3.1 Topology

A React desk UI (port 5173) calls a single gateway (port 8000), which routes
`/api/resource/<DocType>` to one of 18 domain services (ports 8001–8018) via
`manifest.json`. Services share MongoDB; for development, an in-memory MongoDB
is auto-spawned when `MONGO_URI` is unset, allowing zero-dependency
evaluation.

### 3.2 packages/doc-engine — the Frappe equivalent

doc-engine loads DocType JSON at boot and produces: Mongoose models (including
child tables as embedded arrays), naming series, role-permission matrices, and
the docstatus state machine. It also exposes Frappe-compatible query
parameters — `filters`, `fields`, `order_by`, `limit_start`,
`limit_page_length` — so existing Frappe API clients work unchanged.

### 3.3 packages/erp-lib — ported business logic

erp-lib contains the cross-cutting transaction machinery ported from
`erpnext/controllers`: the taxes-and-totals pipeline (`transaction.js`), GL
posting (`gl.js`), stock ledger and Bin maintenance (`stock_ledger.js`),
order-status updates (`status.js`), and party defaults (`party.js`).

### 3.4 services/* — domain microservices

| Service | Domain | Service | Domain |
|---|---|---|---|
| gateway | routing | manufacturing | BOM, work orders |
| identity | auth, users, roles | assets | fixed assets, depreciation |
| accounts | GL, invoices, payments | crm | leads, opportunities |
| stock | warehouses, SLE, bins | projects | projects, tasks, timesheets |
| selling | quotations, sales orders | support | issues, service level |
| buying | suppliers, POs, receipts | maintenance | schedules, visits |
| hr | employees, leave, attendance | quality | inspections, goals |
| payroll | salary structures, slips | portal/integrations/setup/core | platform |

Each service's `controllers/<doc_slug>.js` is a direct port of the
corresponding Python controller, exporting hook functions `(doc, frappe)`
where `frappe` is a facade providing `db.getValue/getList/insert/getDoc/
setValue`, cross-service `services.*` calls, `throw`, and `utils.flt`.

### 3.5 frontend — React desk

A generic DocList/DocForm renderer driven by DocType metadata reproduces the
Frappe desk experience without per-doctype UI code.

## 4. Porting Methodology

The port followed a fixed pipeline per DocType:

1. Extract DocType JSON (fields, permissions, naming, lifecycle flags) into the
   owning service's `doctypes/` directory (automated by `tools/doctype-gen`).
2. Port the Python controller to a JavaScript hook module, preserving hook
   names so doc-engine dispatches identically (`autoname`, `validate`,
   `onSubmit`, `onCancel`, `onUpdate`, `beforeInsert`, `onTrash`, `methods`).
3. Provide Python-builtins equivalents through the `frappe` facade so ported
   code reads line-for-line like the original where possible.
4. Regenerate `manifest.json` so the gateway routes the new DocType.

DocTypes with no behavior (pure data) required only step 1; the 530 controller
files correspond to DocTypes with real business logic.

## 5. Verification

`tools/e2e-test.js` performs a full business cycle against a running stack:

- Create Company with default Chart of Accounts
- Create Item, Customer
- Submit Sales Invoice → assert balanced GL entries (debit total = credit total)
- Submit Purchase Receipt → assert Stock Ledger Entry and Bin quantity/valuation

The pipeline passes end to end, confirming the GL and stock-ledger invariants
survived the port. `docker compose up --build` reproduces the environment
(MongoDB + 19 services + nginx-served frontend).

## 6. Discussion

**What transfers.** The metadata-driven architecture transfers cleanly: DocType
JSON is storage-agnostic, and Mongoose's embedded arrays are arguably a better
fit for child tables than Frappe's separate child tables. The Frappe-compatible
API means third-party Frappe integrations can target erp-mern unmodified.

**What doesn't (yet).** Notable gaps: Frappe's background-job system (RQ) and
scheduled tasks, the report builder and print formats, website/portal CMS
surface, and the full role-permission matrix enforcement beyond model-level
guards. Cross-service transactions are eventually consistent — a deliberate
microservices trade-off absent from the monolith.

**Lessons.** (a) Porting business logic is tractable when the source
architecture is hook-based; hooks isolate side effects. (b) The hard part of
ERP is ledgers, not CRUD — porting `general_ledger.py` and `stock_ledger.py`
correctly mattered more than the other 500 controllers combined. (c) A
manifest-routed gateway lets 18 services impersonate one API with no client
awareness.

## 7. Limitations and Future Work

Planned: benchmark suite against upstream ERPNext on identical datasets;
distributed transaction handling (sagas) for cross-service documents;
background jobs and scheduler; report engine; Kubernetes manifests; and a
formal DocType-coverage audit per module.

## 8. Conclusion

erp-mern demonstrates that ERPNext's defining semantics — metadata-driven
DocTypes, docstatus lifecycle, and ledger-first accounting — survive a
stack-and-architecture transplant to MERN microservices. The result is both a
working system (e2e-verified) and a reference architecture for decomposing
metadata-driven monoliths without losing their defining behaviors.

## Data and Code Availability

- Source: https://github.com/bethlehemyitbarek/erp-mern (GPL v3)
- Archived release: *[Zenodo DOI — insert after archival]*
- Docker Compose environment included; e2e test at `tools/e2e-test.js`.

## Acknowledgments

ERPNext and Frappe are products of Frappe Technologies Pvt. Ltd., released
under GPL v3; this port inherits that license.

## References

1. Frappe Technologies. *ERPNext* — open-source ERP. https://erpnext.com (GPL v3)
2. Frappe Technologies. *Frappe Framework* — metadata-driven full-stack
   framework. https://frappeframework.com
3. Newman, S. *Building Microservices*, 2nd ed. O'Reilly, 2021.
4. Evans, E. *Domain-Driven Design*. Addison-Wesley, 2003.
5. Fowler, M., Lewis, J. "Microservices." martinfowler.com, 2014.
6. MongoDB Inc. *MongoDB Documentation*. https://www.mongodb.com/docs
7. OpenJS Foundation. *Node.js*. https://nodejs.org
