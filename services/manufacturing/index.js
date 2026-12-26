import { createService } from '@erp/doc-engine';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(dir, 'src');

await createService({
  name: 'manufacturing',
  port: 8010,
  doctypesDir: path.join(src, 'doctypes'),
  controllersDir: path.join(src, 'controllers'),
  serviceDir: src,
});
