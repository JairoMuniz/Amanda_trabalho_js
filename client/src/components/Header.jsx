import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function Header(){
  const [up, setUp] = useState(null)
  useEffect(()=>{
    let mounted = true
    const ping = async () => {
      try {
        await api.get('/promotions')
        if(mounted) setUp(true)
      } catch (e) {
        if(mounted) setUp(false)
      }
    }
    ping()
    const t = setInterval(ping, 10000)
    return ()=>{mounted=false; clearInterval(t)}
  },[])

  return (
    <header className="site-header">
      <div style={{maxWidth:1000,margin:'0 auto',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img className="logo" src="/logo.png" alt="Promos'day" onError={(e)=>{ e.target.style.display='none' }} />
          <div className="brand visually-hidden">Promos'day</div>
          <div style={{fontSize:12,background: up? 'rgba(255,255,255,0.12)':'rgba(0,0,0,0.12)', padding:'4px 8px', borderRadius:6}}>{up===null? 'Checking...': up? 'API: ONLINE':'API: OFFLINE'}</div>
        </div>
        <nav>
          <Link to="/">Promos</Link>
          <Link to="/register-user">Cadastro Usuário</Link>
          <Link to="/register-company">Cadastro Empresa</Link>
          <Link to="/login-user">Login Usuário</Link>
          <Link to="/login-company">Login Empresa</Link>
          <Link to="/company-panel">Painel Empresa</Link>
          <Link to="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  )
}
