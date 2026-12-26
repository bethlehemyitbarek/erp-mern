// Single field renderer — maps Frappe fieldtypes to inputs.
import { useEffect, useState } from 'react';
import { api } from './api.js';

export default function Field({ field, value, onChange }) {
  const { fieldname, fieldtype, label, reqd, read_only, options } = field;

  if (fieldtype === 'Check') {
    return (
      <label className="fld">
        <input
          type="checkbox"
          checked={!!value}
          disabled={read_only}
          onChange={(e) => onChange(e.target.checked ? 1 : 0)}
        />{' '}
        {label || fieldname}
      </label>
    );
  }

  if (fieldtype === 'Link') {
    return (
      <label className="fld">
        <span>{label || fieldname}{reqd ? ' *' : ''}</span>
        <LinkInput doctype={options} value={value} onChange={onChange} />
      </label>
    );
  }

  if (fieldtype === 'Select') {
    const opts = (options || '').split('\n').filter(Boolean);
    return (
      <label className="fld">
        <span>{label || fieldname}{reqd ? ' *' : ''}</span>
        <select value={value ?? ''} disabled={read_only} onChange={(e) => onChange(e.target.value)}>
          <option value="" />
          {opts.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
    );
  }

  if (['Small Text', 'Text', 'Long Text', 'Text Editor', 'Code', 'JSON'].includes(fieldtype)) {
    return (
      <label className="fld">
        <span>{label || fieldname}{reqd ? ' *' : ''}</span>
        <textarea value={value ?? ''} disabled={read_only} onChange={(e) => onChange(e.target.value)} />
      </label>
    );
  }

  const inputType =
    fieldtype === 'Date' ? 'date'
    : fieldtype === 'Datetime' ? 'datetime-local'
    : ['Int', 'Float', 'Currency', 'Percent', 'Rating'].includes(fieldtype) ? 'number'
    : 'text';

  return (
    <label className="fld">
      <span>{label || fieldname}{reqd ? ' *' : ''}</span>
      <input
        type={inputType}
        step={fieldtype === 'Int' ? 1 : 'any'}
        value={value ?? ''}
        readOnly={read_only}
        onChange={(e) =>
          onChange(
            inputType === 'number' ? Number(e.target.value) : e.target.value
          )
        }
      />
    </label>
  );
}

function LinkInput({ doctype, value, onChange }) {
  const [opts, setOpts] = useState([]);
  const [term, setTerm] = useState('');
  useEffect(() => {
    if (!doctype || term.length < 1) { setOpts([]); return; }
    const t = setTimeout(() => {
      api
        .list(doctype, {
          filters: [['name', 'like', `%${term}%`]],
          fields: ['name'],
          len: 10,
        })
        .then(setOpts)
        .catch(() => setOpts([]));
    }, 250);
    return () => clearTimeout(t);
  }, [term, doctype]);

  return (
    <span className="link-input">
      <input
        value={value ?? ''}
        onChange={(e) => { setTerm(e.target.value); onChange(e.target.value); }}
        list={`ll-${doctype}`}
      />
      <datalist id={`ll-${doctype}`}>
        {opts.map((o) => <option key={o.name} value={o.name} />)}
      </datalist>
    </span>
  );
}
