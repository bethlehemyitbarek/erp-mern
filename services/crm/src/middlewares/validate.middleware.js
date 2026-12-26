// Body validator factory — NOT auto-mounted (factory, not a middleware fn).
// Apply per-route: router.post('/x', validate({ name: 'required' }), handler)
import { validate } from '@erp/doc-engine/middlewares.js';
export default validate;
