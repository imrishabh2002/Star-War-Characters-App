import React, { useState } from 'react'
import { useAuth } from './AuthContext'

export default function Login(){
  const { login } = useAuth();
  const [username, setUsername] = useState('demo');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState(null);

  async function handle(e){
    e.preventDefault();
    const res = login({username,password});
    if(!res.ok) setError(res.message || 'Login failed');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <form onSubmit={handle} className="max-w-md w-full bg-white p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Sign in</h2>
        {error && <div className="mb-2 text-sm text-red-600">{error}</div>}
        <label className="block mb-2">Username
          <input value={username} onChange={e=>setUsername(e.target.value)} className="w-full border p-2 rounded mt-1" />
        </label>
        <label className="block mb-4">Password
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="w-full border p-2 rounded mt-1" />
        </label>
        <div className="flex justify-between items-center">
          <button className="px-4 py-2 bg-sky-600 text-white rounded">Login</button>
          <div className="text-sm text-gray-600">Use demo / password</div>
        </div>
      </form>
    </div>
  )
}
