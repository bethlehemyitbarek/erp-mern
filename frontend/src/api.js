const TOKEN_KEY = 'erp_token';

export function setToken(t) {
  localStorage.setItem(TOKEN_KEY, t);
}
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

async function req(method, url, body) {
  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    credentials: 'include',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.exception || json.exc || res.statusText);
  return json.data ?? json.message ?? json;
}

export const api = {
  login: (usr, pwd) => req('POST', '/api/auth/login', { usr, pwd }),
  logout: () => req('POST', '/api/auth/logout'),
  me: () => req('GET', '/api/auth/me'),
  manifest: () => req('GET', '/api/manifest'),
  meta: (dt) =>
    req('GET', `/api/resource/${encodeURIComponent(dt)}/meta`),
  list: (dt, { filters, fields, orderBy, start = 0, len = 20 } = {}) => {
    const p = new URLSearchParams();
    if (filters) p.set('filters', JSON.stringify(filters));
    if (fields) p.set('fields', JSON.stringify(fields));
    if (orderBy) p.set('order_by', orderBy);
    p.set('limit_start', start);
    p.set('limit_page_length', len);
    return req('GET', `/api/resource/${encodeURIComponent(dt)}?${p}`);
  },
  get: (dt, name) =>
    req('GET', `/api/resource/${encodeURIComponent(dt)}/${encodeURIComponent(name)}`),
  insert: (dt, doc) => req('POST', `/api/resource/${encodeURIComponent(dt)}`, doc),
  update: (dt, name, doc) =>
    req('PUT', `/api/resource/${encodeURIComponent(dt)}/${encodeURIComponent(name)}`, doc),
  remove: (dt, name) =>
    req('DELETE', `/api/resource/${encodeURIComponent(dt)}/${encodeURIComponent(name)}`),
  submit: (dt, name) =>
    req('POST', `/api/resource/${encodeURIComponent(dt)}/${encodeURIComponent(name)}/submit`),
  cancel: (dt, name) =>
    req('POST', `/api/resource/${encodeURIComponent(dt)}/${encodeURIComponent(name)}/cancel`),
};
