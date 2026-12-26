// Boots every service + gateway. If MONGO_URI is not set and nothing listens
// on localhost:27017, spins up an in-memory MongoDB for dev.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import net from 'node:net';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERVICES_DIR = path.join(ROOT, 'services');

const canConnect = (port) =>
  new Promise((r) => {
    const s = net.connect(port, '127.0.0.1');
    s.once('connect', () => { s.end(); r(true); });
    s.once('error', () => r(false));
    setTimeout(() => r(false), 1500);
  });

let mongoUri = process.env.MONGO_URI;
if (!mongoUri && !(await canConnect(27017))) {
  console.log('[start-all] no MongoDB on :27017 — starting in-memory mongo');
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const mongod = await MongoMemoryServer.create({ instance: { port: 27017 } });
  mongoUri = mongod.getUri();
  console.log(`[start-all] in-memory mongo at ${mongoUri}`);
}
mongoUri = (mongoUri || 'mongodb://localhost:27017').replace(/\/+$/, '');

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const svcPorts = new Set(['gateway', ...Object.values(manifest).map((m) => m.service)]);

const procs = [];
for (const svc of svcPorts) {
  const dir = path.join(SERVICES_DIR, svc);
  if (!fs.existsSync(path.join(dir, 'index.js'))) continue;
  const dbName = svc === 'gateway' ? null : `erp_${svc}`;
  const env = {
    ...process.env,
    MONGO_URI: dbName ? `${mongoUri}/${dbName}` : undefined,
    JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-change-me',
    GATEWAY_URL: 'http://localhost:8000',
  };
  const p = spawn(process.execPath, ['index.js'], {
    cwd: dir,
    env,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  p.stdout.on('data', (d) => process.stdout.write(d));
  p.stderr.on('data', (d) => process.stderr.write(`[${svc}:err] ${d}`));
  procs.push(p);
  console.log(`[start-all] spawned ${svc}`);
}

process.on('SIGINT', () => {
  for (const p of procs) p.kill();
  process.exit(0);
});
