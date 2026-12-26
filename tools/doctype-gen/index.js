// Scans the reference repos (erpnext, frappe, hrms) for DocType JSON files,
// assigns each DocType to a microservice, copies the JSON into that service's
// doctypes/ dir, and writes manifest.json used by the gateway for routing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const REF = path.join(ROOT, '_reference');
const SERVICES_DIR = path.join(ROOT, 'services');

// ---- service topology ------------------------------------------------------
const SERVICES = {
  gateway: 8000, identity: 8001, core: 8002, setup: 8003, crm: 8004,
  selling: 8005, buying: 8006, stock: 8007, accounts: 8008, assets: 8009,
  manufacturing: 8010, projects: 8011, support: 8012, maintenance: 8013,
  quality: 8014, portal: 8015, integrations: 8016, hr: 8017, payroll: 8018,
};

// ERPNext top-level module dir → service
const ERPNEXT_MODULE_MAP = {
  accounts: 'accounts', assets: 'assets', buying: 'buying',
  subcontracting: 'buying', crm: 'crm', manufacturing: 'manufacturing',
  projects: 'projects', quality_management: 'quality', selling: 'selling',
  setup: 'setup', regional: 'setup', stock: 'stock', support: 'support',
  maintenance: 'maintenance', portal: 'portal', bulk_transaction: 'integrations',
  edi: 'integrations', erpnext_integrations: 'integrations',
  shopping_cart: 'integrations', telephony: 'integrations',
  utilities: 'integrations', communication: 'integrations',
};

// Frappe top-level module dir → service
const FRAPPE_MODULE_MAP = {
  core: 'core', desk: 'core', custom: 'core', workflow: 'core',
  automation: 'core', printing: 'core', data_migration: 'core',
  modules: 'core', search: 'core', geo: 'core', contacts: 'core',
  email: 'integrations', integrations: 'integrations',
  website: 'portal', translation: 'core',
};

// HRMS top-level module dir → service
const HRMS_MODULE_MAP = { hr: 'hr', payroll: 'payroll' };

// Identity owns auth-related doctypes regardless of module.
const IDENTITY_DOCTYPES = new Set([
  'User', 'Role', 'Has Role', 'Role Profile', 'User Permission',
  'DocPerm', 'Custom DocPerm', 'Module Profile', 'User Social Login',
  'Connected App', 'OAuth Client', 'OAuth Bearer Token', 'Token Cache',
  'Activity Log', 'Access Log', 'Auth Log', 'Session Default',
]);

function walkDoctypes(baseDir, moduleBase, moduleMap) {
  const out = []; // {meta, service, file}
  const doctypeDirs = [];
  const stack = [baseDir];
  while (stack.length) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch { continue; }
    for (const e of entries) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) {
        if (e.name === 'doctype') doctypeDirs.push(p);
        else stack.push(p);
      }
    }
  }
  for (const dd of doctypeDirs) {
    // module name = first path segment under moduleBase
    const rel = path.relative(moduleBase, dd);
    const module = rel.split(path.sep)[0];
    const service = moduleMap[module];
    for (const dtDir of fs.readdirSync(dd, { withFileTypes: true })) {
      if (!dtDir.isDirectory()) continue;
      const jsonFile = path.join(dd, dtDir.name, `${dtDir.name}.json`);
      if (!fs.existsSync(jsonFile)) continue;
      let meta;
      try {
        meta = JSON.parse(fs.readFileSync(jsonFile, 'utf8'));
      } catch { continue; }
      if (meta.doctype !== 'DocType' || !meta.name) continue;
      out.push({ meta, service: service || 'core', file: jsonFile, module });
    }
  }
  return out;
}

const found = [];
found.push(
  ...walkDoctypes(
    path.join(REF, 'erpnext', 'erpnext'),
    path.join(REF, 'erpnext', 'erpnext'),
    ERPNEXT_MODULE_MAP
  )
);
found.push(
  ...walkDoctypes(
    path.join(REF, 'frappe', 'frappe'),
    path.join(REF, 'frappe', 'frappe'),
    FRAPPE_MODULE_MAP
  )
);
if (fs.existsSync(path.join(REF, 'hrms', 'hrms'))) {
  found.push(
    ...walkDoctypes(
      path.join(REF, 'hrms', 'hrms'),
      path.join(REF, 'hrms', 'hrms'),
      HRMS_MODULE_MAP
    )
  );
}

// ---- write per-service doctype dirs + manifest -----------------------------
const manifest = {}; // doctype → {service, port}
const perService = {};
for (const { meta, service, file, module } of found) {
  const svc = IDENTITY_DOCTYPES.has(meta.name) ? 'identity' : service;
  fs.mkdirSync(path.join(SERVICES_DIR, svc, 'doctypes'), { recursive: true });
  fs.mkdirSync(path.join(SERVICES_DIR, svc, 'controllers'), { recursive: true });
  const out = path.join(SERVICES_DIR, svc, 'doctypes', `${meta.name}.json`);
  fs.copyFileSync(file, out);
  manifest[meta.name] = { service: svc, port: SERVICES[svc], module };
  (perService[svc] ||= []).push(meta.name);
}

fs.writeFileSync(
  path.join(ROOT, 'manifest.json'),
  JSON.stringify(manifest, null, 1)
);

// ---- scaffold service entry files ------------------------------------------
for (const [svc, port] of Object.entries(SERVICES)) {
  if (svc === 'gateway') continue;
  const dir = path.join(SERVICES_DIR, svc);
  fs.mkdirSync(dir, { recursive: true });
  fs.mkdirSync(path.join(dir, 'controllers'), { recursive: true });
  if (!fs.existsSync(path.join(dir, 'package.json'))) {
    fs.writeFileSync(
      path.join(dir, 'package.json'),
      JSON.stringify(
        {
          name: `@erp/${svc}`,
          version: '1.0.0',
          private: true,
          type: 'module',
          scripts: { dev: 'node index.js', start: 'node index.js' },
          dependencies: { '@erp/doc-engine': '*' },
        },
        null,
        1
      )
    );
  }
  if (!fs.existsSync(path.join(dir, 'index.js'))) {
    fs.writeFileSync(
      path.join(dir, 'index.js'),
      `import { createService } from '@erp/doc-engine';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

await createService({
  name: '${svc}',
  port: ${port},
  doctypesDir: path.join(dir, 'doctypes'),
  controllersDir: path.join(dir, 'controllers'),
});
`
    );
  }
}

console.log('DocTypes per service:');
for (const [svc, list] of Object.entries(perService).sort()) {
  console.log(`  ${svc}: ${list.length}`);
}
console.log(`Total: ${found.length} doctypes → manifest.json`);
