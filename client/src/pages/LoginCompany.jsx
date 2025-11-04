import React, { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:4000'

export default function LoginCompany() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
  const resp = await axios.post(`${API}/login-company`, form)
  // salvar token + dados
  localStorage.setItem('company', JSON.stringify(resp.data))
  setMsg('Empresa logada: ' + resp.data.email)
    } catch (err) {
      console.error('LoginCompany error:', err)
      const serverMsg = err.response ? (err.response.data?.error || JSON.stringify(err.response.data)) : null
      setMsg(serverMsg || err.message || 'Network or unknown error')
    }
  }

  return (
    <div className="card">
      <h2>Login Empresa</h2>
      <form onSubmit={submit}>
        <div>
          <label>Email</label>
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label>Senha</label>
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Entrar</button>
        </div>
      </form>
      <div style={{marginTop:12}}>{msg}</div>
    </div>
  )
}
