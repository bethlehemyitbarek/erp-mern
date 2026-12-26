// Cross-service HTTP client — authenticates with an internal service JWT
// (role: Administrator) and propagates x-request-id for tracing.
import { createServiceClient } from '@erp/doc-engine';
import config from '../config/config.js';

export const serviceClient = createServiceClient(config.gatewayUrl, config.service);

export default async function http(p, { method = 'GET', body, requestId } = {}) {
  const res = await fetch(`${config.gatewayUrl}${p}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(requestId ? { 'x-request-id': requestId } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const e = new Error(`remote call failed: ${method} ${p} → ${res.status}`);
    e.status = res.status;
    throw e;
  }
  return res.json();
}
