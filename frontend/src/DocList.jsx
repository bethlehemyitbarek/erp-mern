// List view — columns taken from DocType's in_list_view fields, like Frappe.
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from './api.js';

const DEFAULT_COLS = ['name'];

export default function DocList() {
  const { dt } = useParams();
  const [meta, setMeta] = useState(null);
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    setErr('');
    api.meta(dt).then(setMeta).catch((e) => setErr(e.message));
  }, [dt]);

  const cols =
    meta?.fields?.filter((f) => f.in_list_view).map((f) => f.fieldname) ||
    DEFAULT_COLS;

  const load = () =>
    api
      .list(dt, {
        fields: ['name', 'modified', 'docstatus', ...cols],
        orderBy: 'modified desc',
        len: 50,
      })
      .then(setRows)
      .catch((e) => setErr(e.message));

  useEffect(() => {
    if (meta) load();
  }, [meta]);

  return (
    <div className="doclist">
      <div className="doclist-head">
        <h2>{dt}</h2>
        <Link to={`/doctype/${encodeURIComponent(dt)}/new`} className="btn primary">
          + New {dt}
        </Link>
      </div>
      {err && <p className="err">{err}</p>}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            {cols.map((c) => (
              <th key={c}>{meta?.fields?.find((f) => f.fieldname === c)?.label || c}</th>
            ))}
            {meta?.is_submittable ? <th>Status</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <td>
                <Link to={`/doctype/${encodeURIComponent(dt)}/${encodeURIComponent(r.name)}`}>
                  {r.name}
                </Link>
              </td>
              {cols.map((c) => (
                <td key={c}>{fmt(r[c])}</td>
              ))}
              {meta?.is_submittable ? (
                <td>{['Draft', 'Submitted', 'Cancelled'][r.docstatus]}</td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function fmt(v) {
  if (v == null) return '';
  if (v instanceof Date || /^\d{4}-\d{2}-\d{2}T/.test(String(v))) {
    return new Date(v).toLocaleDateString();
  }
  return String(v);
}
