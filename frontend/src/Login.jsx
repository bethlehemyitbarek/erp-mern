import { useState } from 'react';

export default function Login({ onLogin }) {
  const [usr, setUsr] = useState('Administrator');
  const [pwd, setPwd] = useState('admin');
  const [err, setErr] = useState('');
  return (
    <div className="login">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try { await onLogin(usr, pwd); } catch (x) { setErr(x.message); }
        }}
      >
        <h2>Sign in</h2>
        <input value={usr} onChange={(e) => setUsr(e.target.value)} placeholder="User" />
        <input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="Password" />
        <button className="btn primary">Login</button>
        {err && <p className="err">{err}</p>}
      </form>
    </div>
  );
}
