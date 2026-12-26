import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api, getToken, setToken, clearToken } from './api.js';
import Desk from './Desk.jsx';
import DocList from './DocList.jsx';
import DocForm from './DocForm.jsx';
import Login from './Login.jsx';

export default function App() {
  const nav = useNavigate();
  const [authed, setAuthed] = useState(!!getToken());

  const onLogin = async (usr, pwd) => {
    const r = await api.login(usr, pwd);
    if (r.token) setToken(r.token);
    setAuthed(true);
    nav('/');
  };

  const onLogout = async () => {
    try { await api.logout(); } catch {}
    clearToken();
    setAuthed(false);
    nav('/login');
  };

  if (!authed) {
    return (
      <Routes>
        <Route path="*" element={<Login onLogin={onLogin} />} />
      </Routes>
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <b>ERPNext-MERN</b>
        <button onClick={onLogout} className="btn">Logout</button>
      </header>
      <div className="body">
        <Routes>
          <Route path="/" element={<Desk />} />
          <Route path="/doctype/:dt" element={<DocList />} />
          <Route path="/doctype/:dt/new" element={<DocForm isNew />} />
          <Route path="/doctype/:dt/:name" element={<DocForm />} />
        </Routes>
      </div>
    </div>
  );
}
