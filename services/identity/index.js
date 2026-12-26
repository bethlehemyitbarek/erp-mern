// Identity service — port of Frappe's auth layer.
// Owns User, Role, Has Role, User Permission, DocPerm... doctypes.
// Adds /api/auth/* endpoints on top of the generic DocType resources.
import { createService, toSlug } from '@erp/doc-engine';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, 'src');
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const TOKEN_TTL = process.env.TOKEN_TTL || '24h';

// ---- Frappe/passlib-compatible pbkdf2_sha256 ------------------------------
const B64_CHARS = './0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const b64 = (buf) => {
  // passlib's adapted base64 (same alphabet, no padding)
  return buf
    .toString('base64')
    .replace(/\+/g, '.')
    .replace(/=+$/, '');
};
const b64d = (s) => Buffer.from(s.replace(/\./g, '+'), 'base64');

export function hashPassword(password, rounds = 29000) {
  const salt = crypto.randomBytes(16);
  const hash = crypto.pbkdf2Sync(password, salt, rounds, 32, 'sha256');
  return `$pbkdf2-sha256$${rounds}$${b64(salt)}$${b64(hash)}`;
}

export function verifyPassword(password, stored) {
  const m = /^\$pbkdf2-sha256\$(\d+)\$([./\w]+)\$([./\w]+)$/.exec(stored || '');
  if (!m) return false;
  const [, rounds, salt, checksum] = m;
  const hash = crypto.pbkdf2Sync(password, b64d(salt), Number(rounds), 32, 'sha256');
  return crypto.timingSafeEqual(hash, b64d(checksum));
}

// ---- seeding --------------------------------------------------------------
async function seedRoles(registry) {
  const roleModel = registry.model('Role');
  const hasRole = registry.model('Has Role');
  const roles = new Set(['Administrator', 'All', 'Guest', 'System Manager']);
  // collect every role referenced in any service's doctype permissions
  const servicesDir = path.resolve(dir, '..');
  for (const svc of fs.readdirSync(servicesDir)) {
    const dtDir = path.join(servicesDir, svc, 'src', 'doctypes');
    if (!fs.existsSync(dtDir)) continue;
    for (const f of fs.readdirSync(dtDir)) {
      const meta = JSON.parse(fs.readFileSync(path.join(dtDir, f), 'utf8'));
      for (const p of meta.permissions || []) {
        if (p.role) roles.add(p.role);
      }
    }
  }
  for (const r of roles) {
    if (!(await roleModel.exists({ _id: r }))) {
      await roleModel.create({
        _id: r,
        role_name: r,
        name: r,
        owner: 'Administrator',
      });
    }
  }
  console.log(`[identity] seeded ${roles.size} roles`);
  return { roleModel, hasRole };
}

async function seedAdministrator(registry) {
  const userModel = registry.model('User');
  const hasRole = registry.model('Has Role');
  const adminPwd = process.env.ADMIN_PASSWORD || 'admin';
  const mk = async (u) => {
    if (!(await userModel.exists({ _id: u._id }))) {
      await userModel.create({ ...u, password_hash: hashPassword(adminPwd) });
    }
  };
  await mk({
    _id: 'Administrator',
    first_name: 'Administrator',
    email: 'admin@example.com',
    enabled: 1,
    user_type: 'System User',
  });
  await mk({
    _id: 'Guest',
    first_name: 'Guest',
    email: 'guest@example.com',
    enabled: 1,
    user_type: 'Website User',
  });
  for (const [user, role] of [
    ['Administrator', 'Administrator'],
    ['Administrator', 'System Manager'],
    ['Administrator', 'All'],
    ['Guest', 'Guest'],
  ]) {
    if (!(await hasRole.exists({ parent: user, role }))) {
      await hasRole.create({
        _id: crypto.randomBytes(5).toString('hex'),
        parent: user,
        parentfield: 'roles',
        parenttype: 'User',
        role,
      });
    }
  }
}

async function extraRoutes(app, { registry }) {
  const userModel = registry.model('User');
  const hasRole = registry.model('Has Role');

  const rolesOf = async (user) => {
    const rows = await hasRole.find({ parent: user }).lean();
    const roles = rows.map((r) => r.role);
    roles.push('All');
    if (user === 'Administrator') roles.push('Administrator', 'System Manager');
    return [...new Set(roles)];
  };

  app.post('/api/auth/login', async (req, res) => {
    const { usr, pwd } = req.body;
    const user = await userModel
      .findOne({ $or: [{ _id: usr }, { email: usr }] })
      .lean();
    if (!user || !user.enabled) {
      return res.status(401).json({ exception: 'User disabled or missing' });
    }
    if (!verifyPassword(pwd, user.password_hash)) {
      return res.status(401).json({ exception: 'Invalid credentials' });
    }
    const roles = await rolesOf(user._id);
    const token = jwt.sign({ sub: user._id, roles }, JWT_SECRET, {
      expiresIn: TOKEN_TTL,
    });
    res
      .cookie('sid', token, { httpOnly: true })
      .json({
        message: 'Logged In',
        full_name: user.full_name || user.first_name,
        user: user._id,
        token,
        roles,
      });
  });

  app.post('/api/auth/logout', (_req, res) => {
    res.clearCookie('sid').json({ message: 'Logged Out' });
  });

  app.get('/api/auth/me', async (req, res) => {
    res.json({ user: req.user });
  });

  // internal role lookup used by other services if they need fresh roles
  app.get('/internal/user/:name/roles', async (req, res) => {
    res.json({ roles: await rolesOf(req.params.name) });
  });

  await seedRoles(registry);
  await seedAdministrator(registry);
  console.log('[identity] seeded users/roles');
}

await createService({
  name: 'identity',
  port: 8001,
  doctypesDir: path.join(src, 'doctypes'),
  controllersDir: path.join(src, 'controllers'),
  serviceDir: src,
  extraRoutes,
});
