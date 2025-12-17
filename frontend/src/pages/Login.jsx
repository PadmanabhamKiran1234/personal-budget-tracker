import React, { useState } from 'react';
import api, { setAuthToken } from '../api/apiClient';
import { saveAuth } from '../utils/auth';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email,setEmail] = useState('testuser@example.com');
  const [password,setPassword] = useState('Password123!');
  const [err,setErr] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      saveAuth(data.token, data.user);
      setAuthToken(data.token);
      nav('/dashboard');
    } catch (err) {
      setErr(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <form onSubmit={submit} className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl mb-4">Login</h2>
        {err && <div className="text-sm text-red-600 mb-2">{err}</div>}
        <label className="block mb-2">Email</label>
        <input type="email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-2 border rounded mb-3"/>
        <label className="block mb-2">Password</label>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full p-2 border rounded mb-4"/>
        <button className="w-full py-2 rounded bg-blue-600 text-white">Login</button>
      </form>
    </div>
  );
}
