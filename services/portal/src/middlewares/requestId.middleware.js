// Attaches req.requestId + x-request-id response header. Auto-mounted by the
// doc-engine (3-arg signature = mountable middleware).
import { requestId } from '@erp/doc-engine/middlewares.js';
export default requestId();
