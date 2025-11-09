import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();
export function useAuth(){ return useContext(AuthContext) }

function fakeToken() {
  return { token: 'fake-jwt-'+Math.random().toString(36).slice(2), expiresAt: Date.now() + 60_000 };
}

export function AuthProvider({children}){
  const [user, setUser] = useState(null);
  const [tokenInfo, setTokenInfo] = useState(null);

  useEffect(()=>{
    const saved = localStorage.getItem('sw_auth');
    if(saved){ const parsed = JSON.parse(saved); setUser(parsed.user); setTokenInfo(parsed.tokenInfo); }
  },[]);

  useEffect(()=>{
    if(!tokenInfo) return;
    const now = Date.now();
    const msLeft = tokenInfo.expiresAt - now;
    if(msLeft <= 0){ setUser(null); setTokenInfo(null); localStorage.removeItem('sw_auth'); return; }
    const timeout = setTimeout(()=>{
      const newToken = fakeToken();
      setTokenInfo(newToken);
      localStorage.setItem('sw_auth', JSON.stringify({user, tokenInfo: newToken}));
      console.log('Silent refreshed token');
    }, Math.max(0, msLeft - 10000));
    return ()=>clearTimeout(timeout);
  },[tokenInfo, user]);

  function login({username,password}){
    if(username==='demo' && password==='password'){
      const t = fakeToken();
      setUser({username}); setTokenInfo(t); localStorage.setItem('sw_auth', JSON.stringify({user:{username}, tokenInfo: t}));
      return { ok: true };
    }
    return { ok: false, message: 'Invalid credentials' };
  }

  function logout(){ setUser(null); setTokenInfo(null); localStorage.removeItem('sw_auth') }

  return <AuthContext.Provider value={{user, tokenInfo, login, logout}}>{children}</AuthContext.Provider>;
}
