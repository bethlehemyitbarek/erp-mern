// Form view — renders a DocType's layout (tabs/sections/columns) from its meta,
// child tables as editable grids, with Save/Submit/Cancel/Amend actions.
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from './api.js';
import Field from './Field.jsx';
import ChildTable from './ChildTable.jsx';

const LAYOUT = new Set(['Section Break', 'Column Break', 'Tab Break', 'Fold', 'Heading']);

export default function DocForm({ isNew }) {
  const { dt, name } = useParams();
  const nav = useNavigate();
  const [meta, setMeta] = useState(null);
  const [doc, setDoc] = useState({});
  const [err, setErr] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    api.meta(dt).then(setMeta).catch((e) => setErr(e.message));
  }, [dt]);

  useEffect(() => {
    if (!isNew && name) {
      api.get(dt, name).then(setDoc).catch((e) => setErr(e.message));
    } else {
      setDoc({ docstatus: 0 });
    }
  }, [dt, name, isNew]);

  // order fields by meta.field_order (Frappe's layout order)
  const ordered = useMemo(() => {
    if (!meta?.fields) return [];
    const order = meta.field_order || meta.fields.map((f) => f.fieldname);
    const byName = Object.fromEntries(meta.fields.map((f) => [f.fieldname, f]));
    return order.map((n) => byName[n]).filter(Boolean);
  }, [meta]);

  if (!meta) return <p className="err">{err || 'Loading…'}</p>;

  const set = (fn, v) => setDoc((d) => ({ ...d, [fn]: v }));
  const setChild = (fn, rows) => set(fn, rows);

  const save = async () => {
    setErr(''); setMsg('');
    try {
      const saved = isNew
        ? await api.insert(dt, doc)
        : await api.update(dt, name, doc);
      setMsg('Saved');
      if (isNew) nav(`/doctype/${encodeURIComponent(dt)}/${encodeURIComponent(saved.name)}`);
    } catch (e) {
      setErr(e.message);
    }
  };

  const action = async (fn) => {
    setErr(''); setMsg('');
    try {
      const d = await fn();
      setDoc(d);
      setMsg('Done');
    } catch (e) {
      setErr(e.message);
    }
  };

  // group fields into sections/columns per layout breaks
  const blocks = [];
  let cur = { section: null, cols: [[]] };
  for (const f of ordered) {
    if (f.fieldtype === 'Tab Break') {
      if (cur.cols[0].length) blocks.push(cur);
      cur = { section: f.label || f.fieldname, cols: [[]] };
      continue;
    }
    if (f.fieldtype === 'Section Break') {
      if (cur.cols[0].length) blocks.push(cur);
      cur = { section: f.label, cols: [[]] };
      continue;
    }
    if (f.fieldtype === 'Column Break') {
      cur.cols.push([]);
      continue;
    }
    if (LAYOUT.has(f.fieldtype)) continue;
    cur.cols[cur.cols.length - 1].push(f);
  }
  if (cur.cols[0].length) blocks.push(cur);

  return (
    <div className="docform">
      <div className="docform-head">
        <h2>
          {dt} {doc.name ? `· ${doc.name}` : '· New'}
          {meta.is_submittable === 1 && (
            <span className={`badge ds${doc.docstatus}`}>
              {['Draft', 'Submitted', 'Cancelled'][doc.docstatus || 0]}
            </span>
          )}
        </h2>
        <div>
          {doc.docstatus === 0 || isNew ? (
            <button className="btn primary" onClick={save}>Save</button>
          ) : null}
          {meta.is_submittable === 1 && doc.docstatus === 0 && doc.name ? (
            <button className="btn" onClick={() => action(() => api.submit(dt, doc.name))}>
              Submit
            </button>
          ) : null}
          {meta.is_submittable === 1 && doc.docstatus === 1 ? (
            <button className="btn danger" onClick={() => action(() => api.cancel(dt, doc.name))}>
              Cancel
            </button>
          ) : null}
        </div>
      </div>
      {err && <p className="err">{err}</p>}
      {msg && <p className="ok">{msg}</p>}

      {blocks.map((b, i) => (
        <section key={i}>
          {b.section && <h4>{b.section}</h4>}
          <div className={`cols cols-${b.cols.length}`}>
            {b.cols.map((col, j) => (
              <div key={j} className="col">
                {col.map((f) =>
                  f.fieldtype === 'Table' || f.fieldtype === 'Table MultiSelect' ? (
                    <ChildTable
                      key={f.fieldname}
                      parentDoctype={dt}
                      field={f}
                      rows={doc[f.fieldname] || []}
                      onChange={(rows) => setChild(f.fieldname, rows)}
                    />
                  ) : (
                    <Field
                      key={f.fieldname}
                      field={f}
                      value={doc[f.fieldname]}
                      onChange={(v) => set(f.fieldname, v)}
                    />
                  )
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
