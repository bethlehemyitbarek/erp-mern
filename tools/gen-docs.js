// Generates docs/modules/<NN>-<module>.md for every module:
// FR summary + per-doctype full field tables + permissions + naming + ported logic.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'docs', 'modules');
fs.mkdirSync(OUT, { recursive: true });

const MODULE_ORDER = [
  'Setup', 'Accounts', 'Stock', 'Selling', 'Buying', 'Subcontracting',
  'Manufacturing', 'Assets', 'Projects', 'Support', 'CRM', 'HR', 'Payroll',
  'Quality Management', 'Maintenance', 'Portal', 'Website', 'Integrations',
  'Email', 'Telephony', 'EDI', 'Communication', 'ERPNext Integrations',
  'Utilities', 'Regional', 'Bulk Transaction', 'Core', 'Workflow',
  'Automation', 'Desk', 'Custom', 'Printing', 'Contacts', 'Geo', 'Flow',
  'Studio',
];

const FR = {
  'Setup': 'Company and master data foundation: Companies (with default accounts), Customers/Suppliers/Item groups (nested-set trees), Territories, UOMs + conversions, currencies, holiday lists, branches, departments, brands, sales partners/persons, authorization rules, global defaults, and regional tax settings.',
  'Accounts': 'Double-entry bookkeeping: Chart of Accounts (nested set), journals, invoices, payments (with advance allocation + party ledger), payment terms, taxes (item templates + rules), fiscal years + periods, budgets, cost centers + allocation, dunning, exchange rate revaluation, period closing, opening balances, reconciliations (payment, bank, clearance), POS invoicing + closing, subscriptions, invoice discounting, share transfers, promotions/pricing rules, ledger merges and repost tooling, deferred revenue/expense, process statements of account.',
  'Stock': 'Inventory: Items (variants, barcodes, reorder levels, UOM), item prices + price lists + attribute values, warehouses + bins, stock ledger entries (SLE) with moving-average and FIFO valuation, serial numbers + batch + serial/batch bundles, stock entries (receipt/issue/transfer/manufacture/repack), delivery notes, purchase receipts, material requests, pick lists, shipment parcels, stock reservations, stock reconciliation + repost valuation, landed cost vouchers + additional costs, quality inspections, stock settings + UOM replacement.',
  'Selling': 'Sales cycle: Quotations → Sales Orders (with delivery/payment schedules, taxes, discounts, POS profile links) → invoices; proforma invoices, installation notes, product bundles, party-specific item restrictions, SMS center, industry types, sales partner types, selling settings.',
  'Buying': 'Procurement cycle: Request for Quotation → Supplier Quotation → Purchase Order (taxes, schedules, items) → receipts/invoices; supplier + supplier groups, buying settings, request-for-quotation supplier items.',
  'Subcontracting': 'Outsource manufacturing: subcontracting BOMs (finished good + service item + raw materials), subcontracting orders (RM supply to supplier warehouse, consumption), receipts, inward orders.',
  'Manufacturing': 'Production: BOMs (exploded items, operations, scrap, cost rollups), Work Orders (material transfer + manufacturing, job cards, required items, status), Production Plans (MR items from orders/forecast, sub-assembly), Routings + Operations + Workstations (+types + components + plant floors), downtime entries, BOM creator/update tools + logs, manufacturing settings.',
  'Assets': 'Fixed assets: asset categories (depreciation rules + account maps), assets (purchase, CWIP, depreciation schedules, splits/movements/repairs), depreciation schedules + journal posting, asset value adjustments, maintenance (teams, tasks, logs), repairs with consumed stock, shift allocation/factors, capitalization, locations (tree), activity log.',
  'Projects': 'Project delivery: projects (tasks, milestones, billing, customer), tasks (dependencies, weights, kanban), timesheets (activity + billing + salary costing), project updates, templates, types, activity types + costs, settings.',
  'Support': 'Customer service: issues (SLA-tracked status/priority/resolution), warranty claims, service level agreements (priorities, response/resolution, holidays), issue types/priorities, support settings.',
  'CRM': 'Leads/opportunities pipeline: leads (qualification → conversion), opportunities (lost reasons, competition, quoting), prospects, campaigns + email campaigns, contracts + templates, appointments + booking settings, sales stages, market segments, competitors, opportunity types, CRM settings.',
  'HR': 'Human resources (hrms): employees (lifecycle: onboarding, transfers, promotions, separation, F&F), attendance + checkins + requests, shifts (types, assignments, schedules, locations, requests), leaves (types, allocations, applications, ledgers, encashment, policies, block lists, adjustments, compensatory), expense claims + travel, advances, grievances, referrals, skill maps, grades, health insurance, documents, recruitment (job openings/requisitions, applicants, offers, interviews, feedback, appointment letters), performance (appraisals + cycles + templates + KRAs + goals + feedback), training (programs, events, results, feedback), staff plans, overtime, vehicle logs, exit interviews, settings.',
  'Payroll': 'Payroll processing: salary structures + components + assignments, salary slips (earnings/deductions, tax, loans), payroll entries (bulk slip generation), payroll periods + corrections + settings, additional salary, incentives, retention bonuses, arrears, withholdings, benefits (applications, claims, ledger), tax exemption (categories, declarations, proofs, other income), income tax slabs, gratuities + rules.',
  'Quality Management': 'Quality: procedures (nested), goals + objectives, reviews, meetings, actions, feedback templates + feedbacks, non-conformances, quality inspection linkage.',
  'Maintenance': 'After-sales maintenance: maintenance schedules (periodic per item) and visits (work done, completion status).',
  'Portal': 'Customer portal requests: personal data download/deletion (GDPR).',
  'Website': 'Website CMS: web pages, templates, forms (+submissions), themes, sidebars, slideshows, website settings/scripts/route meta, help categories + articles (knowledge base), discussion topics/replies, page views, UTM tracking (campaigns/mediums/sources), colors, about/contact settings.',
  'Integrations': 'External integrations: integration request logs, webhooks + request logs, document follow, bulk transaction logs, code lists, common codes, Google services (calendar/contacts/settings), OAuth provider/authorization settings, Plaid, push notifications, LDAP, geolocation, video, EDI/telephony support doctypes.',
  'Email': 'Email subsystem: accounts (SMTP/IMAP), domains, groups + members, queues + flag queues, rules, templates, unsubscribes, unhandled mail, auto email reports.',
  'Telephony': 'Call handling: call logs, telephony call types, voice/incoming-call settings.',
  'EDI': 'Electronic data interchange code lists.',
  'Communication': 'Communication mediums/channel registry.',
  'ERPNext Integrations': 'ERPNext-specific integration endpoints.',
  'Utilities': 'Utility doctypes (misc tools and helpers).',
  'Regional': 'Regional compliance: UAE/South Africa VAT settings and helpers.',
  'Bulk Transaction': 'Bulk document processing logs (job + per-doc rows).',
  'Core': 'Frappe framework data: DocTypes/fields/property setters/customization, users-visible framework tables (comments, versions, files, attachments, deleted docs), tags, notes, todos, events, addresses/contacts (see Contacts), errors + activity + access + audit logs, reports + prepared reports, dashboards + charts + number cards + kanban, workspaces + sidebars + desk icons/layouts, pages + modules + domains, packages, scheduling + RQ jobs, notifications, data import/export + bulk update, print formats, system + security + print + global-search + session settings, workflows (see Workflow module), translations, system console, submission queue, automation (see Automation module), naming rules + settings.',
  'Workflow': 'State machines: workflows (states + transitions + actions), workflow states/action masters, transition tasks.',
  'Automation': 'Automation engine: assignment rules, automation events/subscriptions, flows, triggers, runs, settings.',
  'Desk': 'Desk UI metadata: workspaces, sidebars, desktop icons/layouts, list/calendar/kanban views, onboardings, form tours, notes, custom HTML blocks, global search.',
  'Custom': 'Customization records: custom fields, property setters, client scripts, custom roles/workspaces, customize-form tool state.',
  'Printing': 'Print: print formats (+ field templates/snippets), print settings/styles, headings, letter heads.',
  'Contacts': 'Party links: Addresses (+templates), Contacts (emails/phones/links).',
  'Geo': 'Geography: countries, currencies.',
  'Flow': 'AI/flow builder: providers, models, agents, skills, tools, sessions, runs, triggers, knowledge bases + chunks + sources, agent memory, settings.',
  'Studio': 'Studio app builder: apps + files, components, pages.',
};

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const slug = (s) => s.toLowerCase().replace(/\s+/g, '_').replace(/-/g, '_');

// gather doctypes per module
const modules = new Map();
for (const svc of fs.readdirSync(path.join(ROOT, 'services'))) {
  const dd = path.join(ROOT, 'services', svc, 'doctypes');
  if (!fs.existsSync(dd)) continue;
  const ctrlDir = path.join(ROOT, 'services', svc, 'controllers');
  for (const f of fs.readdirSync(dd)) {
    const m = JSON.parse(fs.readFileSync(path.join(dd, f), 'utf8'));
    const entry = { meta: m, service: svc, controller: null };
    const cf = path.join(ctrlDir, `${slug(m.name)}.js`);
    if (fs.existsSync(cf)) {
      const src = fs.readFileSync(cf, 'utf8');
      const hooks = ['autoname','validate','beforeInsert','onUpdate','onSubmit','onCancel','onTrash','beforeSave','afterInsert']
        .filter((h) => new RegExp(`(function|async function)\\s+${h}\\b|${h}\\s*[:=]`).test(src));
      const methods = [...src.matchAll(/methods:\s*\{([^}]*)\}/gs)].flatMap((x) => x[1].split(',').map((k) => k.trim()).filter(Boolean));
      entry.controller = { hooks, methods };
      entry.controllerFile = f;
    }
    if (!modules.has(m.module || 'Other')) modules.set(m.module || 'Other', []);
    modules.get(m.module || 'Other').push(entry);
  }
}

const badges = (m) => [
  m.istable ? 'child table' : 'standalone',
  m.is_submittable ? 'submittable' : null,
  m.issingle ? 'single' : null,
  m.is_tree ? 'tree' : null,
  m.track_changes ? 'tracked' : null,
  m.naming_rule ? `naming:${m.naming_rule}` : null,
].filter(Boolean).join(' · ');

function docSection(e) {
  const m = e.meta;
  const lines = [];
  lines.push(`### ${m.name}`);
  lines.push('');
  lines.push(`*${badges(m)} — module ${m.module}, service \`${e.service}\`*`);
  if (m.autoname) lines.push(`- **Naming:** \`${m.autoname}\`${m.naming_series ? ` (${m.naming_series})` : ''}`);
  if (m.description) lines.push(`- ${m.description}`);
  // permissions
  const perms = m.permissions || [];
  if (perms.length) {
    lines.push('- **Permissions:**');
    lines.push('');
    lines.push('| Role | read | write | create | delete | submit | cancel | amend | report | import | export | share | print | email |');
    lines.push('|---|---|---|---|---|---|---|---|---|---|---|---|---|---|');
    for (const p of perms) {
      lines.push(`| ${esc(p.role)} | ${p.read?1:0} | ${p.write?1:0} | ${p.create?1:0} | ${p.delete?1:0} | ${p.submit?1:0} | ${p.cancel?1:0} | ${p.amend?1:0} | ${p.report?1:0} | ${p.import?1:0} | ${p.export?1:0} | ${p.share?1:0} | ${p.print?1:0} | ${p.email?1:0} |`);
    }
  }
  // fields
  const fields = m.fields || [];
  lines.push('');
  lines.push('| # | Field | Label | Type | Options | Reqd | Default | In List | Unique | Hidden | Description |');
  lines.push('|---|---|---|---|---|---|---|---|---|---|---|');
  fields.forEach((f, i) => {
    lines.push(`| ${i + 1} | \`${f.fieldname}\` | ${esc(f.label)} | ${f.fieldtype} | ${esc(f.options)} | ${f.reqd ? '✓' : ''} | ${esc(f.default)} | ${f.in_list_view ? '✓' : ''} | ${f.unique ? '✓' : ''} | ${f.hidden ? '✓' : ''} | ${esc(f.description)} |`);
  });
  // controller
  if (e.controller) {
    lines.push('');
    lines.push(`- **Ported logic** (\`services/${e.service}/controllers/${slug(m.name)}.js\`): hooks [${e.controller.hooks.join(', ') || '—'}]${e.controller.methods.length ? `; whitelisted methods: ${e.controller.methods.join(', ')}` : ''}`);
  }
  lines.push('');
  return lines.join('\n');
}

let idx = 0;
const orderedMods = [...MODULE_ORDER.filter((m) => modules.has(m)),
  ...[...modules.keys()].filter((m) => !MODULE_ORDER.includes(m))];
const toc = [];
for (const mod of orderedMods) {
  idx++;
  const entries = modules.get(mod).sort((a, b) => (a.meta.istable - b.meta.istable) || a.meta.name.localeCompare(b.meta.name));
  const file = path.join(OUT, `${String(idx).padStart(2, '0')}-${slug(mod)}.md`);
  const standalone = entries.filter((e) => !e.meta.istable);
  const children = entries.filter((e) => e.meta.istable);
  const out = [];
  out.push(`# Module ${idx}: ${mod}`);
  out.push('');
  out.push(`**${entries.length} DocTypes** — ${standalone.length} standalone, ${children.length} child tables.`);
  out.push('');
  out.push('## Functional Requirements');
  out.push('');
  out.push(FR[mod] || `${mod} module doctypes.`);
  out.push('');
  out.push('## DocTypes');
  out.push('');
  out.push('| DocType | Type | Naming | Service | Controller |');
  out.push('|---|---|---|---|---|');
  for (const e of entries) {
    out.push(`| ${e.meta.name} | ${e.meta.istable ? 'child' : e.meta.issingle ? 'single' : e.meta.is_submittable ? 'submittable' : 'doc'} | \`${e.meta.autoname || 'auto'}\` | ${e.service} | ${e.controller ? '✓' : '—'} |`);
  }
  out.push('');
  out.push('---');
  out.push('');
  for (const e of standalone) out.push(docSection(e));
  if (children.length) {
    out.push('---');
    out.push('');
    out.push('## Child Tables');
    out.push('');
    for (const e of children) out.push(docSection(e));
  }
  fs.writeFileSync(file, out.join('\n'));
  toc.push(`| ${idx} | [${mod}](${String(idx).padStart(2, '0')}-${slug(mod)}.md) | ${entries.length} | ${standalone.length} | ${children.length} |`);
  console.log(`${idx}. ${mod}: ${entries.length} doctypes (${standalone.length} standalone)`);
}
const index = ['# ERPNext-MERN Module Documentation', '',
  'Complete functional requirements + data models for every module. Generated from DocType specs — every field is listed.',
  '', '| # | Module | DocTypes | Standalone | Child |', '|---|---|---|---|---|',
  ...toc, ''].join('\n');
fs.writeFileSync(path.join(OUT, 'README.md'), index);
console.log('\nWrote ' + orderedMods.length + ' module docs to docs/modules/');
