// OpenAPI 3.0 generation from DocType metadata — the spec is built live from
// the registry so docs always match the deployed model surface.
const FT_OAS = {
  Data: 'string', 'Small Text': 'string', Text: 'string', 'Long Text': 'string',
  'Text Editor': 'string', 'HTML Editor': 'string', 'Markdown Editor': 'string',
  Select: 'string', Link: 'string', 'Dynamic Link': 'string', ReadOnly: 'string',
  Autocomplete: 'string', 'Barcode': 'string', Code: 'string', Color: 'string',
  Date: 'string', Time: 'string', Datetime: 'string', Duration: 'string',
  Password: 'string', Phone: 'string', Signature: 'string',
  Int: 'integer', 'Long Int': 'integer', Percent: 'number', Float: 'number',
  Currency: 'number', Rating: 'number', Check: 'boolean', JSON: 'object',
  Attach: 'string', 'Attach Image': 'string', Geolocation: 'string',
  Image: 'string', Icon: 'string', HTML: 'string',
};
const oasType = (f) => {
  const t = FT_OAS[f.fieldtype] || 'string';
  if (t === 'string' && f.fieldtype === 'Datetime') return { type: 'string', format: 'date-time' };
  if (t === 'string' && f.fieldtype === 'Date') return { type: 'string', format: 'date' };
  return { type: t };
};

export function buildOpenApi(registry, serviceName) {
  const schemas = {};
  const paths = {};
  const tags = new Set();
  for (const [dt, meta] of registry.metas) {
    if (meta.istable) continue;
    tags.add(meta.module || 'General');
    const props = {};
    for (const f of meta.fields || []) {
      if (['Section Break', 'Column Break', 'Tab Break', 'HTML', 'Button', 'Heading', 'Fold', 'Break'].includes(f.fieldtype)) continue;
      if (f.fieldtype === 'Table' || f.fieldtype === 'Table MultiSelect') {
        props[f.fieldname] = { type: 'array', items: { $ref: `#/components/schemas/${(f.options || 'Row').replace(/\s+/g, '_')}` } };
      } else {
        props[f.fieldname] = { ...oasType(f), description: f.label || f.fieldname };
        if (f.fieldtype === 'Link') props[f.fieldname].description = `Link → ${f.options}`;
      }
    }
    schemas[dt.replace(/\s+/g, '_')] = {
      type: 'object',
      properties: {
        name: { type: 'string' }, owner: { type: 'string' },
        creation: { type: 'string', format: 'date-time' },
        modified: { type: 'string', format: 'date-time' },
        ...(meta.is_submittable ? { docstatus: { type: 'integer', enum: [0, 1, 2] } } : {}),
        ...props,
      },
      required: (meta.fields || []).filter((f) => f.reqd && !props[f.fieldname]?.items).map((f) => f.fieldname),
    };
    const p = `/api/resource/${dt}`;
    paths[p] = {
      get: { tags: [meta.module || 'General'], summary: `List ${dt}`, parameters: [
        { name: 'filters', in: 'query', schema: { type: 'string' }, description: 'Frappe filter JSON' },
        { name: 'fields', in: 'query', schema: { type: 'string' } },
        { name: 'limit', in: 'query', schema: { type: 'integer' } },
        { name: 'limit_start', in: 'query', schema: { type: 'integer' } },
      ], responses: { 200: { description: 'OK' } } },
      post: { tags: [meta.module || 'General'], summary: `Create ${dt}`,
        requestBody: { content: { 'application/json': { schema: { $ref: `#/components/schemas/${dt.replace(/\s+/g, '_')}` } } } },
        responses: { 200: { description: 'Created' } } },
    };
    paths[`${p}/{name}`] = {
      get: { tags: [meta.module || 'General'], summary: `Fetch ${dt}`, parameters: [{ name: 'name', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'OK' } } },
      put: { tags: [meta.module || 'General'], summary: `Update ${dt}`, parameters: [{ name: 'name', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'OK' } } },
      delete: { tags: [meta.module || 'General'], summary: `Delete ${dt}`, parameters: [{ name: 'name', in: 'path', required: true, schema: { type: 'string' } }], responses: { 200: { description: 'OK' } } },
    };
  }
  return {
    openapi: '3.0.3',
    info: { title: `erp-mern — ${serviceName}`, version: '1.0.0', description: `Auto-generated from ${registry.metas.size} DocType metas` },
    paths, components: { schemas },
    tags: [...tags].sort().map((t) => ({ name: t })),
  };
}
