// Generates WMS-style spec docs per module (v2 — lossless coverage):
//   docs/functional-requirements/NN-<module>.md  (W<N> section, XX-NN reqs, P0-P2,
//                                               methods + cross-service surface + source fixtures)
//   docs/data-model/NN-<module>.md               (SECTION N, N.M tables — every field incl.
//                                               layout rows + all attrs + full perms + doc meta)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_FR = path.join(ROOT, 'docs', 'functional-requirements');
const OUT_DM = path.join(ROOT, 'docs', 'data-model');
fs.mkdirSync(OUT_FR, { recursive: true });
fs.mkdirSync(OUT_DM, { recursive: true });

const MODULE_ORDER = [
  'Setup', 'Accounts', 'Stock', 'Selling', 'Buying', 'Subcontracting',
  'Manufacturing', 'Assets', 'Projects', 'Support', 'CRM', 'HR', 'Payroll',
  'Quality Management', 'Maintenance', 'Portal', 'Website', 'Integrations',
  'Email', 'Telephony', 'EDI', 'Communication', 'ERPNext Integrations',
  'Utilities', 'Regional', 'Bulk Transaction', 'Core', 'Workflow',
  'Automation', 'Desk', 'Custom', 'Printing', 'Contacts', 'Geo', 'Flow', 'Studio',
];
const PREFIX = {
  Setup: 'SU', Accounts: 'AC', Stock: 'ST', Selling: 'SL', Buying: 'BY',
  Subcontracting: 'SC', Manufacturing: 'MF', Assets: 'AA', Projects: 'PJ',
  Support: 'SP', CRM: 'CR', HR: 'HR', Payroll: 'PY',
  'Quality Management': 'QM', Maintenance: 'MT', Portal: 'PL', Website: 'WS',
  Integrations: 'IT', Email: 'EM', Telephony: 'TL', EDI: 'ED',
  Communication: 'CM', 'ERPNext Integrations': 'EI', Utilities: 'UT',
  Regional: 'RG', 'Bulk Transaction': 'BT', Core: 'CO', Workflow: 'WF',
  Automation: 'AU', Desk: 'DS', Custom: 'CZ', Printing: 'PF', Contacts: 'CT',
  Geo: 'GE', Flow: 'FL', Studio: 'SD',
};
const MODULE_FR_SUMMARY = {
  'Setup': 'Company and master-data foundation: companies with default accounts, customer/supplier/item groups as nested-set trees, territories, UOMs and conversion factors, currency exchange, holiday lists, branches, departments, brands, sales partners and salespersons, authorization rules and global defaults.',
  'Accounts': 'Double-entry bookkeeping: chart of accounts tree, journals, sales/purchase/POS invoices, payment entries with advance allocation, payment terms and requests, taxes and charges, fiscal years and periods, budgets, cost centers, dunning, exchange-rate revaluation, period closing, opening balances, payment/bank reconciliations, subscriptions, invoice discounting, pricing rules, deferred revenue/expense, and ledger repost/merge tooling.',
  'Stock': 'Inventory control: item masters (variants, barcodes, UOMs, reorder levels), price lists and item prices, warehouses and bins, the stock ledger (SLE) with moving-average and FIFO valuation, serial numbers, batches and serial/batch bundles, stock entries, delivery notes, purchase receipts, material requests, pick lists, shipments, stock reservations, stock reconciliation and repost valuation, landed cost vouchers, quality inspections and stock settings.',
  'Selling': 'Sales cycle: quotations, sales orders with delivery and payment schedules, proforma invoices, installation notes, product bundles, party-specific items, SMS center, industry and sales partner types, and selling settings.',
  'Buying': 'Procurement: request for quotation, supplier quotations, purchase orders with taxes and schedules, supplier master data and buying settings.',
  'Subcontracting': 'Outsourced manufacturing: subcontracting BOMs, orders with raw-material supply to supplier warehouses, receipts with consumption, and inward orders.',
  'Manufacturing': 'Production: BOMs with exploded items, operations and cost rollups; work orders with material transfer, job cards and required items; production plans; routings, operations, workstations, plant floors; downtime, BOM tooling and manufacturing settings.',
  'Assets': 'Fixed assets: asset categories with depreciation rules, asset register, depreciation schedules, movements, repairs, value adjustments, shift factors, maintenance teams/logs, capitalization and locations.',
  'Projects': 'Project delivery: projects, tasks with dependencies, timesheets with billing and costing, project updates, templates, activity types and costs, settings.',
  'Support': 'Customer service: SLA-tracked issues, warranty claims, service level agreements with priorities and response/resolution times, issue types and priorities, support settings.',
  'CRM': 'Sales pipeline: leads and qualification, opportunities with lost reasons, prospects, campaigns and email campaigns, contracts, appointments and booking settings, sales stages, market segments and competitors.',
  'HR': 'Human resources: employee lifecycle (onboarding, transfer, promotion, separation), attendance and checkins, shift management, leave management (types, allocations, applications, ledger, encashment, policies), expense claims and travel, advances, grievances, referrals, recruitment (openings, applicants, offers, interviews), performance appraisals with KRAs and goals, training, overtime, vehicle logs and settings.',
  'Payroll': 'Payroll: salary structures, components and assignments; salary slips with earnings/deductions; payroll entries and periods; additional salary, incentives, retention bonus and arrears; benefits and tax exemption handling; income tax slabs; gratuity.',
  'Quality Management': 'Quality system: procedures, goals and objectives, reviews, meetings, corrective actions, feedback templates and feedback, non-conformance.',
  'Maintenance': 'After-sales service: periodic maintenance schedules and maintenance visits.',
  'Portal': 'Portal requests: personal data download and deletion requests.',
  'Website': 'Website CMS: web pages, templates and forms, themes, sidebars, slideshows, settings, knowledge base (help categories/articles), discussions, analytics and UTM tracking.',
  'Integrations': 'External integration plumbing: integration request logs, webhooks, document follow, bulk transaction logs, code lists, Google services, OAuth provider settings, Plaid, LDAP, push/incoming-call/video/geolocation settings.',
  'Email': 'Email subsystem: accounts with SMTP/IMAP, domains, groups, queues, rules, templates, unsubscriptions, unhandled mail and auto email reports.',
  'Telephony': 'Telephony: call logs, call types and voice/incoming-call settings.',
  'EDI': 'Electronic data interchange code lists.',
  'Communication': 'Communication medium registry.',
  'ERPNext Integrations': 'ERPNext integration endpoints.',
  'Utilities': 'Utility doctypes.',
  'Regional': 'Regional compliance: UAE and South Africa VAT settings and related doctypes.',
  'Bulk Transaction': 'Bulk document processing logs.',
  'Core': 'Platform framework: DocType metadata and customization, files and attachments, comments, versions, tags, notes, todos, events, logs (error, activity, access, audit), reports and prepared reports, dashboards, workspaces and pages, scheduling and RQ jobs, notifications, data import/export, bulk update, document naming rules, print formats, system/security settings, translations and the system console.',
  'Workflow': 'State machines: workflows with states, transitions and actions.',
  'Automation': 'Automation: assignment rules, event subscriptions, flows, triggers, runs and settings.',
  'Desk': 'Desk UI metadata: workspaces, sidebars, desktop icons and layouts, list/calendar/kanban views, onboarding and form tours.',
  'Custom': 'Customization: custom fields, property setters, client scripts, custom roles and workspaces.',
  'Printing': 'Printing: print formats, field templates and snippets, settings, styles and headings, letter heads.',
  'Contacts': 'Party contact data: addresses with templates and contacts with emails/phones/links.',
  'Geo': 'Geography: countries and currencies.',
  'Flow': 'AI flow builder: providers, models, agents, skills, tools, sessions, runs, triggers and knowledge bases.',
  'Studio': 'Studio app builder: apps, files, components and pages.',
};

const slug = (s) => String(s).toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_');
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const LAYOUT = new Set(['Section Break', 'Column Break', 'Tab Break', 'Heading', 'Fold', 'Button', 'HTML', 'Read Only', 'Icon', 'Vue Component']);
const CORE_FIELD_KEYS = new Set(['fieldname', 'label', 'fieldtype', 'options', 'reqd', 'default', 'unique', 'description', 'in_list_view', 'hidden', 'idx', 'insert_after']);
const META_SKIP = new Set(['name', 'fields', 'permissions', 'field_order', 'doctype', 'engine', 'creation', 'modified', 'modified_by', 'owner', 'module', 'idx']);

const TYPE_MAP = {
  Data: 'VARCHAR(140)', Link: 'VARCHAR(140)', 'Dynamic Link': 'VARCHAR(140)',
  Select: 'VARCHAR(140)', 'Small Text': 'TEXT', Text: 'TEXT', 'Long Text': 'TEXT',
  'Text Editor': 'TEXT', 'Markdown Editor': 'TEXT', 'HTML Editor': 'TEXT',
  Code: 'TEXT', JSON: 'JSON', Int: 'INT', Float: 'DECIMAL(18,6)',
  Percent: 'DECIMAL(18,6)', Currency: 'DECIMAL(18,6)', Date: 'DATE',
  Datetime: 'DATETIME(6)', Time: 'TIME', Check: 'TINYINT(1) NOT NULL DEFAULT 0',
  Password: 'VARCHAR(255)', Attach: 'VARCHAR(500)', 'Attach Image': 'VARCHAR(500)',
  Image: 'VARCHAR(500)', Color: 'VARCHAR(20)', Rating: 'DECIMAL(3,2)',
  Duration: 'INT', Geolocation: 'JSON', Barcode: 'VARCHAR(140)',
  Phone: 'VARCHAR(50)', Signature: 'VARCHAR(500)', Autocomplete: 'VARCHAR(140)',
};

// ---------- gather doctypes ----------
const modules = new Map();
for (const svc of fs.readdirSync(path.join(ROOT, 'services'))) {
  const dd = path.join(ROOT, 'services', svc, 'doctypes');
  if (!fs.existsSync(dd)) continue;
  const ctrlDir = path.join(ROOT, 'services', svc, 'controllers');
  for (const f of fs.readdirSync(dd)) {
    const m = JSON.parse(fs.readFileSync(path.join(dd, f), 'utf8'));
    const e = { meta: m, service: svc, ctrl: null, throws: [], methods: [], xrefs: [] };
    const cf = path.join(ctrlDir, `${slug(m.name)}.js`);
    if (fs.existsSync(cf)) {
      const src = fs.readFileSync(cf, 'utf8');
      e.ctrl = {
        hooks: ['autoname', 'validate', 'beforeInsert', 'onUpdate', 'onSubmit', 'onCancel', 'onTrash', 'afterInsert', 'beforeSave']
          .filter((h) => new RegExp(`(async\\s+)?function\\s+${h}\\b`).test(src)),
      };
      e.throws = [...src.matchAll(/frappe\.throw\((['"`])((?:\\.|(?!\1).)*)\1\)/gs)].map((x) => x[2]);
      e.methods = [...src.matchAll(/methods:\s*\{([^}]*)\}/gs)]
        .flatMap((x) => x[1].split(',').map((k) => k.trim()).filter(Boolean));
      e.xrefs = [...new Set([...src.matchAll(/frappe\.(?:services|db)\.\w+\(\s*'([^']+)'/g)].map((x) => x[1]))];
    }
    const key = m.module || 'Other';
    if (!modules.has(key)) modules.set(key, []);
    modules.get(key).push(e);
  }
}

// ---------- gather source fixtures (reports, print formats, notifications, workspaces...) ----------
const FIXTURE_DIRS = {
  report: 'Report', print_format: 'Print Format', notification: 'Notification',
  workspace: 'Workspace', dashboard: 'Dashboard', dashboard_chart: 'Dashboard Chart',
  number_card: 'Number Card', page: 'Page', letter_head: 'Letter Head',
  web_form: 'Web Form', web_template: 'Web Template', client_script: 'Client Script',
  server_script: 'Server Script', onboarding_step: 'Onboarding Step',
  module_onboarding: 'Module Onboarding', form_tour: 'Form Tour',
  custom_html_block: 'Custom HTML Block', portal_menu_item: 'Portal Menu Item',
  navbar_item: 'Navbar Item', sidebar: 'Sidebar',
  dashboard_chart_source: 'Dashboard Chart Source', dock: 'Dock',
  financial_report_template: 'Financial Report Template',
  insights_workbook: 'Insights Workbook', permission_type: 'Permission Type',
  print_format_field_template: 'Print Format Field Template',
  print_style: 'Print Style', sidebar_item_type: 'Sidebar Item Type',
  studio_app: 'Studio App', website_theme: 'Website Theme',
};
const fixtures = new Map(); // module → {type → [items]}
// ---------- python source surface ----------
// doc_slug → {classHooks[], moduleFuncs{whitelisted,other}}, reportSlug → hasPy, moduleDir → topLevelPy[]
const pyDoctype = new Map();
const pyReportHasScript = new Map();
const pyModuleFiles = new Map(); // module name → [{dir, file, funcs}]
const REF = path.join(ROOT, '_reference');
const PY_HOOKS = ['autoname', 'before_naming', 'before_validate', 'validate', 'before_save', 'before_insert', 'after_insert', 'on_update', 'on_submit', 'on_cancel', 'on_trash', 'onload', 'on_change', 'before_update_after_submit', 'on_update_after_submit', 'before_rename', 'after_rename', 'before_print', 'on_payment_authorized', 'on_recurring'];

function pyFunctions(src) {
  // top-level defs + whether decorated @frappe.whitelist
  const out = [];
  const re = /(^|\n)([ \t]*)(@frappe\.whitelist\([^\n]*\)\s*\n[ \t]*)?def\s+([A-Za-z_]\w*)\s*\(/g;
  let m;
  while ((m = re.exec(src)) !== null) {
    const indent = m[2].replace(/\t/g, '    ').length;
    out.push({ name: m[4], indent, whitelisted: !!m[3] });
  }
  return out;
}
function scanPython(base, pkgName) {
  const walk = (dir, depth) => {
    if (depth > 5) return;
    let ents;
    try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of ents) {
      if (!ent.isDirectory()) continue;
      const p = path.join(dir, ent.name);
      if (ent.name === 'doctype') {
        for (const docDir of fs.readdirSync(p)) {
          const pyFile = path.join(p, docDir, `${docDir}.py`);
          const pyTest = path.join(p, docDir, `test_${docDir}.py`);
          if (!fs.existsSync(pyFile)) continue;
          try {
            const src = fs.readFileSync(pyFile, 'utf8');
            const fns = pyFunctions(src);
            pyDoctype.set(docDir, {
              classHooks: [...new Set(fns.filter((f) => f.indent === 4).map((f) => f.name))],
              moduleFuncs: fns.filter((f) => f.indent === 0),
              testFile: fs.existsSync(pyTest),
              path: path.relative(REF, pyFile),
            });
          } catch { }
        }
      } else if (ent.name === 'report') {
        for (const repDir of fs.readdirSync(p)) {
          const rp = path.join(p, repDir, `${repDir}.py`);
          if (fs.existsSync(rp)) pyReportHasScript.set(repDir, true);
        }
      } else {
        walk(p, depth + 1);
      }
    }
  };
  walk(base, 0);
  // module-level *.py files (api/, utils.py etc.) — map dir name → module label via doctype metas later
  for (const modDir of fs.readdirSync(base, { withFileTypes: true })) {
    if (!modDir.isDirectory()) continue;
    const md = path.join(base, modDir.name);
    for (const [sub, listName] of [['', 'root'], ['api', 'api'], ['utils', 'utils']]) {
      const sd = sub ? path.join(md, sub) : md;
      if (!fs.existsSync(sd)) continue;
      for (const f of fs.readdirSync(sd).filter((x) => x.endsWith('.py') && x !== '__init__.py')) {
        const fp = path.join(sd, f);
        try {
          const fns = pyFunctions(fs.readFileSync(fp, 'utf8')).filter((x) => x.indent === 0);
          if (!fns.length) continue;
          if (!pyModuleFiles.has(modDir.name)) pyModuleFiles.set(modDir.name, []);
          pyModuleFiles.get(modDir.name).push({ dir: `${modDir.name}/${sub || ''}${f}`, funcs: fns });
        } catch { }
      }
    }
  }
}
const MODDIR_TO_MODULE = new Map(); // erpnext dir slug → module name (from a representative doctype meta)
for (const app of fs.readdirSync(REF)) {
  const appDir = path.join(REF, app);
  if (!fs.statSync(appDir).isDirectory()) continue;
  for (const pkg of fs.readdirSync(appDir)) {
    const pkgDir = path.join(appDir, pkg);
    if (fs.statSync(pkgDir).isDirectory() && !pkg.startsWith('.')) {
      scanFixtures(pkgDir);
      scanPython(pkgDir);
    }
  }
}
function scanFixtures(base) {
  if (!fs.existsSync(base)) return;
  const walk = (dir, depth) => {
    if (depth > 4) return;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!ent.isDirectory()) continue;
      const p = path.join(dir, ent.name);
      if (FIXTURE_DIRS[ent.name]) {
        for (const sub of fs.readdirSync(p)) {
          const jf = path.join(p, sub, `${sub}.json`);
          if (!fs.existsSync(jf)) continue;
          try {
            const j = JSON.parse(fs.readFileSync(jf, 'utf8'));
            const mod = j.module || 'Core';
            if (!fixtures.has(mod)) fixtures.set(mod, {});
            const bucket = fixtures.get(mod);
            const t = j.doctype || FIXTURE_DIRS[ent.name];
            (bucket[t] = bucket[t] || []).push(j);
          } catch { /* malformed fixture — skip */ }
        }
      } else {
        walk(p, depth + 1);
      }
    }
  };
  walk(base, 0);
}

const priority = (m) => {
  if (m.issingle) return 'P2';
  if (m.is_submittable) return 'P0';
  if (/Settings|Tool|Log|Queue|Importer|Control Panel/i.test(m.name)) return 'P2';
  return 'P1';
};
const actors = (m) => {
  const roles = (m.permissions || []).filter((p) => p.create || p.write || p.submit).map((p) => p.role);
  return roles.length ? [...new Set(roles)].slice(0, 4).join(', ') : 'System Administrator';
};

// ---------- data model ----------
function dmSection(e, num) {
  const m = e.meta;
  const t = slug(m.name);
  const out = [];
  out.push(`${num} ${t}`);
  out.push('');
  const purposes = [`${m.name} — ${m.description || (m.istable ? 'child table rows embedded in parent documents' : `${m.module} module document`)}.`];
  purposes.push(`Served by the \`${e.service}\` microservice.`);
  if (m.is_submittable) purposes.push('Submittable document — draft (0) → submitted (1) → cancelled (2).');
  if (m.issingle) purposes.push('Single (one-row settings) document.');
  if (m.is_tree) purposes.push('Nested-set tree (lft/rgt).');
  if (m.autoname) purposes.push(`Naming: ${m.autoname}.`);
  if (e.ctrl) purposes.push(`Ported controller: ${e.ctrl.hooks.join(', ') || '—'}.`);
  out.push(`Description: ${purposes.join(' ')}`);
  out.push('');
  out.push('Sensitivity: Internal');
  out.push('');
  // python source surface — everything the upstream .py contains vs ported
  const py = pyDoctype.get(t);
  if (py) {
    const ported = new Set(e.ctrl?.hooks || []);
    const hookBits = [];
    for (const h of py.classHooks) {
      const isLifecycle = PY_HOOKS.includes(h);
      const st = ported.has(h) ? 'ported' : (isLifecycle ? 'pending' : 'method (not ported)');
      hookBits.push(`${h} [${st}]`);
    }
    out.push(`Python source: \`${py.path}\`${py.testFile ? ' (+ test file)' : ''}`);
    if (hookBits.length) out.push(`- class members (${hookBits.length}): ${hookBits.join(', ')}`);
    const wl = py.moduleFuncs.filter((f) => f.whitelisted).map((f) => f.name);
    const oth = py.moduleFuncs.filter((f) => !f.whitelisted).map((f) => f.name);
    if (wl.length) out.push(`- whitelisted server methods (${wl.length}): ${wl.join(', ')}`);
    if (oth.length) out.push(`- module functions (${oth.length}): ${oth.join(', ')}`);
    out.push('');
  }

  // doc-level meta — every key preserved
  const metaBits = [];
  for (const [k, v] of Object.entries(m)) {
    if (META_SKIP.has(k) || v == null || v === '' || v === 0 || v === false) continue;
    metaBits.push(`\`${k}\`=${typeof v === 'object' ? JSON.stringify(v) : v}`);
  }
  if (metaBits.length) {
    out.push('Doc meta: ' + metaBits.join(' · '));
    out.push('');
  }
  // permissions — full matrix
  const perms = m.permissions || [];
  if (perms.length) {
    const permKeys = [...new Set(perms.flatMap((p) => Object.keys(p)))].filter((k) => !['parent', 'parentfield', 'parenttype', 'doctype', 'name', 'idx', 'creation', 'modified', 'modified_by', 'owner', 'docstatus'].includes(k));
    const rest = permKeys.filter((k) => k !== 'role');
    out.push(`Permissions (${perms.length} rows):`);
    out.push('');
    out.push(`| ${['Role', ...rest].join(' | ')} |`);
    out.push(`|${'---|'.repeat(rest.length + 1)}`);
    for (const p of perms) {
      out.push(`| ${esc(p.role)} | ${rest.map((k) => p[k] ?? '').join(' | ')} |`);
    }
    out.push('');
  }
  out.push('| Field | Type | Description |');
  out.push('|---|---|---|');
  out.push('| row_id | CHAR(36) NOT NULL | Surrogate key |');
  out.push('| name | VARCHAR(140) NOT NULL | Business key — all references point here |');
  const layoutRows = [];
  for (const f of m.fields || []) {
    if (LAYOUT.has(f.fieldtype)) { layoutRows.push(f); continue; }
    // all extra attrs preserved losslessly
    const extra = Object.entries(f).filter(([k]) => !CORE_FIELD_KEYS.has(k) && f[k] !== '' && f[k] != null && f[k] !== 0 && f[k] !== false)
      .map(([k, v]) => `${k}=${typeof v === 'object' ? JSON.stringify(v) : v}`);
    const desc = colDesc(f) + (extra.length ? ` {${extra.join('; ')}}` : '');
    if (['Table', 'Table MultiSelect'].includes(f.fieldtype)) {
      out.push(`| ${f.fieldname} | ${f.fieldtype} | Child rows → \`${slug(f.options)}\`${extra.length ? ` {${extra.join('; ')}}` : ''} |`);
      continue;
    }
    out.push(`| ${f.fieldname} | ${colType(f)} | ${esc(desc)} |`);
  }
  out.push('| owner | VARCHAR(140) | User who created the record |');
  out.push('| creation | DATETIME(6) | Creation timestamp |');
  out.push('| modified | DATETIME(6) | Last update timestamp |');
  out.push('| modified_by | VARCHAR(140) | User who last updated the record |');
  if (m.is_submittable) out.push('| docstatus | TINYINT(1) NOT NULL DEFAULT 0 | 0 Draft, 1 Submitted, 2 Cancelled |');
  out.push('| idx | INT NOT NULL DEFAULT 0 | Row ordering index |');
  if (layoutRows.length) {
    out.push('');
    out.push(`Layout elements (${layoutRows.length}) — UI structure, not stored columns:`);
    out.push('');
    out.push('| Field | Type | Label / Options |');
    out.push('|---|---|---|');
    for (const f of layoutRows) out.push(`| ${f.fieldname} | ${f.fieldtype} | ${esc(f.label || f.options || '')} |`);
  }
  const idxList = ['PRIMARY KEY (row_id)', `UNIQUE INDEX uk_${t}_name (name)`];
  for (const f of m.fields || []) {
    if (f.fieldtype === 'Link') idxList.push(`INDEX ix_${t}_${f.fieldname} (name, ${f.fieldname})`);
    if (f.unique) idxList.push(`UNIQUE INDEX uq_${t}_${f.fieldname} (${f.fieldname})`);
    if (f.search_index) idxList.push(`INDEX ix_${t}_${f.fieldname}_search (${f.fieldname})`);
  }
  out.push('');
  out.push('Indexes:');
  for (const i of idxList) out.push(`- ${i}`);
  out.push('');
  out.push('---');
  out.push('');
  return out.join('\n');
}
function colType(f) {
  if (f.fieldtype === 'Check') return 'TINYINT(1) NOT NULL DEFAULT 0';
  const t = TYPE_MAP[f.fieldtype] || 'VARCHAR(140)';
  return f.reqd && !t.includes('NOT NULL') ? `${t} NOT NULL` : t;
}
function colDesc(f) {
  const bits = [];
  if (f.fieldtype === 'Link') bits.push(`FK → ${slug(f.options)}`);
  if (f.fieldtype === 'Dynamic Link') bits.push(`FK via ${f.options}`);
  if (f.fieldtype === 'Select' && f.options) bits.push(`one of: ${f.options.split('\n').join(', ')}`);
  if (f.description) bits.push(f.description);
  if (f.unique) bits.push('unique');
  if (f.default) bits.push(`default ${f.default}`);
  if (!bits.length) bits.push(f.label || f.fieldname);
  return bits.join('; ');
}

// ---------- functional requirements ----------
function frSection(e, num, modPrefix, modName) {
  const m = e.meta;
  const id = `${modPrefix}-${String(num).padStart(2, '0')}`;
  const p = priority(m);
  const out = [];
  out.push(`### ${id}: ${m.name} [${p}]`);
  out.push('');
  out.push('| Field | Value |');
  out.push('|---|---|');
  out.push(`| Functional Requirement ID | ${id} |`);
  out.push(`| Requirement Name | ${m.name} |`);
  out.push(`| Module | ${modName} / DocType ${m.name} |`);
  out.push(`| Priority | ${p} |`);
  out.push(`| Actor | ${actors(m)} |`);
  out.push(`| Source | ERPNext ${m.module} module — doctype spec \`${e.service}/doctypes/${slug(m.name)}.json\`${e.ctrl ? ' + ported controller' : ''} |`);
  const py = pyDoctype.get(slug(m.name));
  if (py) {
    const ported = new Set(e.ctrl?.hooks || []);
    const pending = py.classHooks.filter((h) => !ported.has(h) && PY_HOOKS.includes(h));
    const pywl = py.moduleFuncs.filter((f) => f.whitelisted).map((f) => f.name);
    const pyDesc = [`\`${py.path}\` — ${py.classHooks.length} class members, ${py.moduleFuncs.length} module functions`];
    if (pending.length) pyDesc.push(`lifecycle hooks pending port: ${pending.join(', ')}`);
    if (pywl.length) pyDesc.push(`whitelisted: ${pywl.join(', ')}`);
    out.push(`| Python Source | ${pyDesc.join('; ')} |`);
  }
  const d = [];
  d.push(`The system shall maintain ${m.name} records in the ${m.module} module.`);
  if (m.autoname && m.autoname !== 'hash') {
    const series = m.autoname.startsWith('naming_series') && m.naming_series ? ` (${m.naming_series})` : '';
    d.push(`Each record shall be named per rule \`${m.autoname}\`${series}.`);
  }
  if (m.is_submittable) d.push('The document shall follow the draft → submit → cancel lifecycle, with amendment via `amended_from`.');
  if (m.is_tree) d.push('Records shall form a nested-set tree (lft/rgt); a node may not be its own parent.');
  const reqd = (m.fields || []).filter((f) => f.reqd && !LAYOUT.has(f.fieldtype));
  if (reqd.length) d.push(`Required fields: ${reqd.map((f) => `\`${f.fieldname}\`${f.label ? ` (${f.label})` : ''}`).join(', ')}.`);
  const links = (m.fields || []).filter((f) => f.fieldtype === 'Link');
  if (links.length) d.push(`References: ${links.map((f) => `\`${f.fieldname}\` → ${f.options}`).join('; ')}.`);
  const tables = (m.fields || []).filter((f) => f.fieldtype === 'Table');
  if (tables.length) d.push(`Child tables: ${tables.map((f) => `\`${f.fieldname}\` (${f.options})`).join('; ')}.`);
  const checks = (m.fields || []).filter((f) => f.fieldtype === 'Check');
  if (checks.length) d.push(`Flags: ${checks.map((f) => `\`${f.fieldname}\``).join(', ')}.`);
  for (const th of e.throws) d.push(`The system shall reject the record with \`${String(th).replace(/`/g, "'")}\` when the rule fails.`);
  if (e.xrefs.length) d.push(`Reads/writes other doctypes: ${e.xrefs.map((x) => `\`${x}\``).join(', ')}.`);
  if (e.ctrl?.hooks.length) d.push(`Business logic hooks executed on the document pipeline: ${e.ctrl.hooks.join(', ')}.`);
  if (e.methods.length) d.push(`Whitelisted methods exposed: ${e.methods.join(', ')} (POST /api/method/${e.service}.<method>).`);
  d.push(`Data model: ${(m.fields || []).length} spec fields — see Data Model §${modName}.`);
  out.push(`| Description | ${d.join(' ')} |`);
  const ac = [];
  if (reqd.length) ac.push(`GIVEN a new ${m.name}, WHEN required fields (${reqd.slice(0, 3).map((f) => f.fieldname).join(', ')}) are missing, THEN the system blocks save with a validation error`);
  for (const th of e.throws) ac.push(`GIVEN a ${m.name} violating the rule, WHEN it is saved, THEN the system blocks with "${String(th).replace(/`/g, "'")}"`);
  if (m.is_submittable) ac.push(`GIVEN a submitted ${m.name}, WHEN it is cancelled, THEN its docstatus becomes 2 and downstream effects are reversed`);
  if (!ac.length) ac.push(`GIVEN a valid ${m.name}, WHEN saved, THEN it is persisted and readable via /api/resource/${m.name}`);
  out.push(`| Acceptance Criteria | ${ac.map((x) => '- ' + x).join('<br>')} |`);
  const impact = [`table \`${slug(m.name)}\` in service \`${e.service}\``];
  if (e.ctrl) impact.push(`controller \`services/${e.service}/controllers/${slug(m.name)}.js\``);
  out.push(`| System Impact | ${impact.join('; ')} |`);
  out.push('');
  return out.join('\n');
}

// ---------- emit ----------
let idx = 0;
const ordered = [...MODULE_ORDER.filter((m) => modules.has(m)),
  ...[...modules.keys()].filter((m) => !MODULE_ORDER.includes(m))];
const frToc = [], dmToc = [];
for (const mod of ordered) {
  idx++;
  const entries = modules.get(mod).sort((a, b) =>
    (a.meta.istable - b.meta.istable) || a.meta.name.localeCompare(b.meta.name));
  const standalone = entries.filter((e) => !e.meta.istable);
  const children = entries.filter((e) => e.meta.istable);
  const prefix = PREFIX[mod] || 'XX';
  const fname = `${String(idx).padStart(2, '0')}-${slug(mod)}.md`;

  // ---- FR doc ----
  const fr = [];
  fr.push(`# W${idx}: ${mod} — Functional Requirements`);
  fr.push('');
  fr.push(`> ERPNext-MERN · ${entries.length} DocTypes (${standalone.length} standalone, ${children.length} child) · ${standalone.length} requirements`);
  fr.push('');
  fr.push('## Overview');
  fr.push('');
  fr.push(MODULE_FR_SUMMARY[mod] || `${mod} module.`);
  fr.push('');
  fr.push('## Requirements');
  fr.push('');
  standalone.forEach((e, i) => fr.push(frSection(e, i + 1, prefix, mod)));
  if (children.length) {
    fr.push('## Child-Table Coverage');
    fr.push('');
    fr.push('The following child tables are governed by their parent requirements above:');
    fr.push('');
    for (const e of children) fr.push(`- **${e.meta.name}** (\`${slug(e.meta.name)}\`) — ${e.meta.description || 'child rows'}`);
    fr.push('');
  }
  // ---- source fixture surface (reports etc.) ----
  const fx = fixtures.get(mod);
  if (fx) {
    fr.push('## ERPNext Source Surface (fixtures — porting status)');
    fr.push('');
    for (const [type, items] of Object.entries(fx).sort()) {
      fr.push(`**${type}** (${items.length}):`);
      fr.push('');
      if (type === 'Report') {
        fr.push('| Report | Type | Ref DocType | Impl | Roles | Status |');
        fr.push('|---|---|---|---|---|---|');
        for (const r of items.sort((a, b) => (a.report_name || a.name).localeCompare(b.report_name || b.name))) {
          const roles = (r.roles || []).map((x) => x.role || x).join(', ');
          const impl = pyReportHasScript.has(slug(r.name)) ? '.py script' : (r.report_type === 'Query Report' && r.query ? 'SQL query' : 'meta');
          fr.push(`| ${esc(r.report_name || r.name)} | ${r.report_type || ''} | ${r.ref_doctype || ''} | ${impl} | ${esc(roles)} | not ported |`);
        }
      } else {
        for (const r of items.sort((a, b) => (a.name || '').localeCompare(b.name || ''))) {
          fr.push(`- ${esc(r.title || r.name)}${r.channel ? ` (${r.channel})` : ''}`);
        }
      }
      fr.push('');
    }
  }
  // ---- module-level python surface (api/, utils, top-level files) ----
  const pyMod = pyModuleFiles.get(slug(mod));
  if (pyMod) {
    fr.push('## Module-Level Python Surface (not tied to a doctype)');
    fr.push('');
    fr.push('| File | Functions | Whitelisted |');
    fr.push('|---|---|---|');
    for (const pf of pyMod.sort((a, b) => a.dir.localeCompare(b.dir))) {
      const wl = pf.funcs.filter((f) => f.whitelisted).map((f) => f.name);
      fr.push(`| \`${pf.dir}\` | ${pf.funcs.length} | ${wl.join(', ') || '—'} |`);
    }
    fr.push('');
  }
  fs.writeFileSync(path.join(OUT_FR, fname), fr.join('\n'));

  // ---- DM doc ----
  const dm = [];
  dm.push(`# SECTION ${idx}: ${mod.toUpperCase()} — Data Model`);
  dm.push('');
  dm.push(`> ERPNext-MERN · ${entries.length} tables (${standalone.length} standalone + ${children.length} child)`);
  dm.push('');
  standalone.forEach((e, i) => dm.push(dmSection(e, `${idx}.${i + 1}`)));
  if (children.length) {
    dm.push(`## Child Tables`);
    dm.push('');
    children.forEach((e, i) => dm.push(dmSection(e, `${idx}.${standalone.length + i + 1}`)));
  }
  fs.writeFileSync(path.join(OUT_DM, fname), dm.join('\n'));

  frToc.push(`| W${idx} | [${mod}](${fname}) | ${standalone.length} |`);
  dmToc.push(`| SECTION ${idx} | [${mod}](${fname}) | ${entries.length} |`);
  console.log(`${idx}. ${mod}: ${standalone.length} reqs, ${entries.length} tables${fx ? ', fixtures: ' + Object.entries(fx).map(([t, l]) => t + '×' + l.length).join(',') : ''}`);
}
fs.writeFileSync(path.join(OUT_FR, 'README.md'),
  ['# Functional Requirements — ERPNext-MERN', '', '| W | Module | Requirements |', '|---|---|---|', ...frToc, ''].join('\n'));
fs.writeFileSync(path.join(OUT_DM, 'README.md'),
  ['# Data Model — ERPNext-MERN', '', '| SECTION | Module | Tables |', '|---|---|---|', ...dmToc, ''].join('\n'));
console.log(`\nWrote ${ordered.length * 2} docs → docs/functional-requirements/ + docs/data-model/`);
