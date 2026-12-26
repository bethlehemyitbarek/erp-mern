// Child table grid — fetches the child DocType's meta, shows its in_list_view
// (or first data) fields as columns, rows editable inline + add/remove.
import { useEffect, useState } from 'react';
import { api } from './api.js';
import Field from './Field.jsx';

export default function ChildTable({ field, rows, onChange }) {
  const childDt = field.options; // Table fieldtype stores child doctype in options
  const [meta, setMeta] = useState(null);

  useEffect(() => {
    api.meta(childDt).then(setMeta).catch(() => setMeta(null));
  }, [childDt]);

  const cols =
    meta?.fields
      ?.filter((f) => f.in_list_view || (f.in_list_view === undefined && !layout(f) && f.fieldtype !== 'Table'))
      .slice(0, 8) || [];

  const addRow = () =>
    onChange([...(rows || []), { idx: (rows?.length || 0) + 1 }]);
  const setCell = (i, fn, v) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, [fn]: v } : r)));
  const delRow = (i) => onChange(rows.filter((_, j) => j !== i));

  return (
    <div className="child-table">
      <label className="fld">
        <span>{field.label || field.fieldname}</span>
      </label>
      <table>
        <thead>
          <tr>
            <th>#</th>
            {cols.map((c) => <th key={c.fieldname}>{c.label || c.fieldname}</th>)}
            <th />
          </tr>
        </thead>
        <tbody>
          {(rows || []).map((r, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              {cols.map((c) => (
                <td key={c.fieldname}>
                  <Field
                    field={{ ...c, label: '' }}
                    value={r[c.fieldname]}
                    onChange={(v) => setCell(i, c.fieldname, v)}
                  />
                </td>
              ))}
              <td>
                <button type="button" onClick={() => delRow(i)}>×</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button type="button" className="btn" onClick={addRow}>Add Row</button>
    </div>
  );
}

function layout(f) {
  return ['Section Break', 'Column Break', 'Tab Break', 'Fold', 'Heading', 'HTML'].includes(f.fieldtype);
}
