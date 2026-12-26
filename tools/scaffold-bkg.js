// Scaffold the BKG backend microservice folder standard across services/*.
// Idempotent: moves doctypes/+controllers/ into src/, writes missing standard
// files only (never clobbers), patches index.js to the src/ layout, and wires
// the gateway's middleware/health/docs endpoints.
// Run: node tools/scaffold-bkg.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SERVICES = path.join(ROOT, 'services');
const written = [], moved = [], patched = [];

const w = (file, content) => {
  const p = path.join(SERVICES, file);
  if (fs.existsSync(p)) return;                    // never clobber
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
  written.push(file);
};
const keep = (dir) => w(`${dir}/.gitkeep`, '');
const mv = (svc, from, to) => {
  const a = path.join(SERVICES, svc, from), b = path.join(SERVICES, svc, to);
  if (fs.existsSync(a) && !fs.existsSync(b)) {
    fs.mkdirSync(path.dirname(b), { recursive: true });
    fs.renameSync(a, b); moved.push(`${svc}/${from}`);
  }
};

// ---------- templates ----------
const cfg = (svc, port) => `// Central env-driven config for the ${svc} service.
export default {
  service: '${svc}',
  env: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || ${port},
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/erp_${svc}',
  gatewayUrl: process.env.GATEWAY_URL || 'http://localhost:8000',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  rateLimit: {
    windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000,
    max: Number(process.env.RATE_LIMIT_MAX) || 600,
  },
};
`;

const middlewares = {
  'src/middlewares/requestId.middleware.js':
`// Attaches req.requestId + x-request-id response header. Auto-mounted by the
// doc-engine (3-arg signature = mountable middleware).
import { requestId } from '@erp/doc-engine/middlewares.js';
export default requestId();
`,
  'src/middlewares/rateLimiter.middleware.js':
`// Fixed-window per-IP rate limiter. Tuned via RATE_LIMIT_MAX /
// RATE_LIMIT_WINDOW_MS env vars (see config/config.js).
import { rateLimiter } from '@erp/doc-engine/middlewares.js';
export default rateLimiter();
`,
  'src/middlewares/role.middleware.js':
`// Role guard factory — NOT auto-mounted (factory, not a middleware fn).
// Apply per-route: router.post('/x', role('Accounts Manager'), handler)
import { role } from '@erp/doc-engine/middlewares.js';
export default role;
`,
  'src/middlewares/validate.middleware.js':
`// Body validator factory — NOT auto-mounted (factory, not a middleware fn).
// Apply per-route: router.post('/x', validate({ name: 'required' }), handler)
import { validate } from '@erp/doc-engine/middlewares.js';
export default validate;
`,
};

const utilsFiles = {
  'src/utils/logger.js': `export { logger as default } from '@erp/doc-engine/utils.js';\n`,
  'src/utils/ApiError.js': `export { ApiError as default } from '@erp/doc-engine/utils.js';\n`,
  'src/utils/asyncHandler.js': `export { asyncHandler as default } from '@erp/doc-engine/utils.js';\n`,
  'src/utils/errorHandler.js': `export { errorHandler as default } from '@erp/doc-engine/utils.js';\n`,
  'src/utils/pagination.util.js': `export { pagination as default } from '@erp/doc-engine/utils.js';\n`,
  'src/utils/pick.js': `export { pick as default } from '@erp/doc-engine/utils.js';\n`,
};

const httpClient = (svc) => `// Cross-service HTTP client — authenticates with an internal service JWT
// (role: Administrator) and propagates x-request-id for tracing.
import { createServiceClient } from '@erp/doc-engine';
import config from '../config/config.js';

export const serviceClient = createServiceClient(config.gatewayUrl, config.service);

export default async function http(p, { method = 'GET', body, requestId } = {}) {
  const res = await fetch(\`\${config.gatewayUrl}\${p}\`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(requestId ? { 'x-request-id': requestId } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const e = new Error(\`remote call failed: \${method} \${p} → \${res.status}\`);
    e.status = res.status;
    throw e;
  }
  return res.json();
}
`;

const health = {
  'src/health/liveness.js':
`// GET /health/live — process is up (no dependency checks; k8s liveness probe).
export default (registry) => (_req, res) => res.json({ status: 'alive' });
`,
  'src/health/readiness.js':
`// GET /health/ready — 200 only when MongoDB is connected (k8s readiness probe).
export default (registry) => (_req, res) => {
  const up = registry.connection.readyState === 1;
  res.status(up ? 200 : 503).json({
    status: up ? 'ready' : 'not ready',
    mongo: registry.connection.readyState,
  });
};
`,
};

const swagger = `// OpenAPI spec served at GET /api/docs.json — generated live from the
// service's DocType metas by the doc-engine.
export { buildOpenApi as default } from '@erp/doc-engine/swagger.js';
`;

const scripts = (svc) => ({
  'scripts/wait-for.sh': `#!/usr/bin/env sh
# wait-for.sh <host:port> — block until TCP connect succeeds
host="\${1%%:*}"; port="\${1##*:}"
until nc -z "$host" "$port" 2>/dev/null; do echo "waiting for $host:$port"; sleep 1; done
`,
  'scripts/migrate.sh': `#!/usr/bin/env sh
# DocType models are generated from JSON specs — indexes auto-sync on boot.
# Manual migrations go in src/migrations/.
echo "[${svc}] nothing to migrate (schema generated from doctypes)"
`,
  'scripts/seed.sh': `#!/usr/bin/env sh
# Seeders live in src/seeders/ and run via the service bootstrap.
echo "[${svc}] seeding is handled at service startup"
`,
});

const k8s = (svc, port) => ({
  'deploy/k8s/deployment.yaml': `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ${svc}
  labels: { app: ${svc}, tier: erp }
spec:
  replicas: 1
  selector:
    matchLabels: { app: ${svc} }
  template:
    metadata:
      labels: { app: ${svc} }
    spec:
      containers:
        - name: ${svc}
          image: erp-${svc}:latest
          imagePullPolicy: IfNotPresent
          ports: [{ containerPort: ${port} }]
          envFrom:
            - configMapRef: { name: ${svc}-config }
          env:
            - name: JWT_SECRET
              valueFrom: { secretKeyRef: { name: erp-secrets, key: jwt-secret } }
          livenessProbe:
            httpGet: { path: /health/live, port: ${port} }
            initialDelaySeconds: 10
            periodSeconds: 15
          readinessProbe:
            httpGet: { path: /health/ready, port: ${port} }
            initialDelaySeconds: 5
            periodSeconds: 10
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { cpu: 500m, memory: 512Mi }
`,
  'deploy/k8s/service.yaml': `apiVersion: v1
kind: Service
metadata:
  name: ${svc}
  labels: { app: ${svc} }
spec:
  type: ClusterIP
  selector: { app: ${svc} }
  ports:
    - name: http
      port: ${port}
      targetPort: ${port}
`,
  'deploy/k8s/hpa.yaml': `apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: ${svc}
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: ${svc}
  minReplicas: 1
  maxReplicas: 4
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
`,
  'deploy/k8s/configmap.yaml': `apiVersion: v1
kind: ConfigMap
metadata:
  name: ${svc}-config
data:
  NODE_ENV: production
  COMPOSE_MODE: "1"
  GATEWAY_URL: http://gateway:8000
  MONGO_URI: mongodb://mongo:27017/erp_${svc}
  RATE_LIMIT_MAX: "600"
`,
});

const dotfiles = (svc, port) => ({
  '.nvmrc': '22\n',
  '.env.dev.env': `NODE_ENV=development
PORT=${port}
MONGO_URI=mongodb://localhost:27017/erp_${svc}
GATEWAY_URL=http://localhost:8000
JWT_SECRET=dev-secret-change-me
RATE_LIMIT_MAX=600
`,
  '.gitignore': `node_modules/
.env
*.log
coverage/
`,
  '.dockerignore': `node_modules
tests
docs
*.md
.env*
.git
`,
  'jest.config.js': `export default { testEnvironment: 'node', testMatch: ['**/tests/**/*.test.js'] };\n`,
  '.eslintrc.json': JSON.stringify({
    env: { node: true, es2022: true },
    extends: 'eslint:recommended',
    parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  }, null, 2) + '\n',
  '.prettierrc': JSON.stringify(
    { semi: true, singleQuote: true, trailingComma: 'es5', printWidth: 100 }, null, 2) + '\n',
  'Makefile': `dev:
\tnode index.js

test:
\tnode ../../tools/e2e-test.js

lint:
\tnpx eslint src

docker-build:
\tdocker build -f Dockerfile -t erp-${svc} ../..
`,
  'Dockerfile': `# Per-service image — build from the REPO ROOT:
#   docker build -f services/${svc}/Dockerfile -t erp-${svc} .
FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY packages/doc-engine/package.json packages/doc-engine/
COPY packages/erp-lib/package.json packages/erp-lib/
COPY services/ services/
COPY packages/ packages/
COPY manifest.json .
RUN npm install --omit=dev
ENV COMPOSE_MODE=1
EXPOSE ${port}
CMD ["node", "services/${svc}/index.js"]
`,
});

const readme = (svc, port, nDt, nCtrl) => `# @erp/${svc}

ERPNext-MERN microservice — owns the **${svc}** domain.

## Layout (BKG standard)

| Path | Contents |
|---|---|
| \`src/doctypes/\` | ${nDt} DocType JSON specs → Mongoose models (generated; BKG \`models/\` equivalent) |
| \`src/controllers/\` | ${nCtrl} ported business-logic controllers (BKG \`controllers/\` + \`services/\` merged) |
| \`src/middlewares/\` | requestId + rateLimiter auto-mounted; role/validate are route-level factories |
| \`src/clients/\` | service-JWT HTTP client for cross-service calls |
| \`src/utils/\` | logger, ApiError, asyncHandler, errorHandler, pagination, pick |
| \`src/docs/swagger.js\` | OpenAPI generated from metas → \`GET /api/docs.json\` |
| \`src/health/\` | liveness + readiness probes |
| \`src/{events,jobs,cache,migrations,seeders}\` | extension points (empty) |
| \`config/\` · \`scripts/\` · \`deploy/k8s/\` · \`tests/\` | env config, ops scripts, manifests, tests |

> No \`.sequelizerc\`/ORM config — models are generated from DocType specs by \`@erp/doc-engine\`.

## Endpoints

- \`GET /health\` \`/health/live\` \`/health/ready\` — probes
- \`GET /manifest\` — doctypes owned
- \`GET /api/docs.json\` — OpenAPI 3 spec
- \`/api/resource/<DocType>[/<name>]\` — CRUD + lifecycle
- \`POST /api/method/<fn>\` — whitelisted controller methods

## Run

\`\`\`bash
make dev              # or: node index.js
\`\`\`

Port **${port}** · Mongo \`erp_${svc}\` · Env: \`.env.dev.env\`
`;

// ---------- run ----------
for (const svc of fs.readdirSync(SERVICES)) {
  const dir = path.join(SERVICES, svc);
  const indexJs = path.join(dir, 'index.js');
  if (!fs.statSync(dir).isDirectory() || !fs.existsSync(indexJs)) continue;
  const code = fs.readFileSync(indexJs, 'utf8');
  const port = Number((code.match(/port:\s*(\d+)/) || code.match(/targetFor\((\d+)/) || [])[1]) || 0;
  const isGateway = svc === 'gateway';
  const nDt = fs.existsSync(path.join(dir, 'src/doctypes')) ? fs.readdirSync(path.join(dir, 'src/doctypes')).length
    : fs.existsSync(path.join(dir, 'doctypes')) ? fs.readdirSync(path.join(dir, 'doctypes')).length : 0;
  const nCtrl = fs.existsSync(path.join(dir, 'src/controllers')) ? fs.readdirSync(path.join(dir, 'src/controllers')).length
    : fs.existsSync(path.join(dir, 'controllers')) ? fs.readdirSync(path.join(dir, 'controllers')).length : 0;

  // 1. move code into src/
  if (!isGateway) { mv(svc, 'doctypes', 'src/doctypes'); mv(svc, 'controllers', 'src/controllers'); }

  // 2. patch index.js → src/ paths + serviceDir
  let patchedCode = code;
  if (!code.includes('serviceDir') && !isGateway) {
    patchedCode = code
      .replace(`const dir = path.dirname(fileURLToPath(import.meta.url));`,
        `const dir = path.dirname(fileURLToPath(import.meta.url));\nconst src = path.join(dir, 'src');`)
      .replace(`path.join(dir, 'doctypes')`, `path.join(src, 'doctypes')`)
      .replace(`path.join(dir, 'controllers')`, `path.join(src, 'controllers')`)
      .replace(`path.join(servicesDir, svc, 'doctypes')`, `path.join(servicesDir, svc, 'src', 'doctypes')`)
      .replace(/(controllersDir:[^\n]+\n)/, `$1  serviceDir: src,\n`);
    if (patchedCode !== code) { fs.writeFileSync(indexJs, patchedCode); patched.push(`${svc}/index.js`); }
  }

  // 3. standard dirs + files
  for (const [rel, content] of Object.entries(dotfiles(svc, port))) w(`${svc}/${rel}`, content);
  for (const [rel, content] of Object.entries(scripts(svc))) w(`${svc}/${rel}`, content);
  for (const [rel, content] of Object.entries(k8s(svc, port))) w(`${svc}/${rel}`, content);
  w(`${svc}/config/config.js`, cfg(svc, port));
  w(`${svc}/README.md`, readme(svc, port, nDt, nCtrl));
  if (!isGateway) {
    for (const [rel, content] of Object.entries(middlewares)) w(`${svc}/${rel}`, content);
    for (const [rel, content] of Object.entries(utilsFiles)) w(`${svc}/${rel}`, content);
    w(`${svc}/src/clients/http.client.js`, httpClient(svc));
    for (const [rel, content] of Object.entries(health)) w(`${svc}/${rel}`, content);
    w(`${svc}/src/docs/swagger.js`, swagger);
  } else {
    // gateway is a plain express proxy — same dirs, but mounted inline in index.js
    for (const [rel, content] of Object.entries(utilsFiles)) w(`${svc}/${rel}`, content);
    w(`${svc}/src/clients/http.client.js`, httpClient(svc));
    for (const [rel, content] of Object.entries(health)) w(`${svc}/${rel}`, content);
    w(`${svc}/src/docs/swagger.js`, swagger);
  }
  for (const d of ['src/events', 'src/jobs/queues', 'src/jobs/workers', 'src/cache', 'src/migrations', 'src/seeders'])
    keep(`${svc}/${d}`);
  keep(`${svc}/tests/unit`);
  keep(`${svc}/tests/integration`);
}

console.log(`moved: ${moved.length} dirs`);
console.log(`patched: ${patched.length} index.js`);
console.log(`wrote: ${written.length} files`);
for (const f of written) console.log('  +', f);
