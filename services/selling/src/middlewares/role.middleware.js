// Role guard factory — NOT auto-mounted (factory, not a middleware fn).
// Apply per-route: router.post('/x', role('Accounts Manager'), handler)
import { role } from '@erp/doc-engine/middlewares.js';
export default role;
