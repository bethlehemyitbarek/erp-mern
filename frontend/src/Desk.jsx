// Module browser — like the Frappe desk sidebar: doctypes grouped by module.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from './api.js';

export default function Desk() {
  const [manifest, setManifest] = useState({});
  const [q, setQ] = useState('');
  useEffect(() => {
    api.manifest().then(setManifest).catch(console.error);
  }, []);

  const modules = {};
  for (const [dt, info] of Object.entries(manifest)) {
    const mod = info.service || 'core';
    (modules[mod] ||= []).push(dt);
  }
  const filtered = (list) =>
    list.filter((d) => d.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="desk">
      <input
        className="search"
        placeholder="Search DocTypes…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <div className="modules">
        {Object.entries(modules)
          .sort()
          .map(([mod, dts]) => {
            const list = filtered(dts).sort();
            if (!list.length) return null;
            return (
              <div key={mod} className="module">
                <h3>{mod}</h3>
                {list.map((dt) => (
                  <Link key={dt} to={`/doctype/${encodeURIComponent(dt)}`}>
                    {dt}
                  </Link>
                ))}
              </div>
            );
          })}
      </div>
    </div>
  );
}
