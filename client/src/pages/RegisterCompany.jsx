import React, { useState } from 'react'
import axios from 'axios'

const API = 'http://localhost:4000'

export default function RegisterCompany() {
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '' })
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    try {
      const resp = await axios.post(`${API}/register-company`, form)
      setMsg('Empresa registrada: ' + resp.data.email)
    } catch (err) {
      console.error('RegisterCompany error:', err)
      const serverMsg = err.response ? (err.response.data?.error || JSON.stringify(err.response.data)) : null
      setMsg(serverMsg || err.message || 'Network or unknown error')
    }
  }

  return (
    <div className="card">
      <h2>Cadastro de Empresa</h2>
      <form onSubmit={submit}>
        <div>
          <label>Nome da Empresa</label>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label>Email</label>
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </div>
        <div>
          <label>Senha</label>
          <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        </div>
        <div>
          <label>Endereço</label>
          <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Registrar Empresa</button>
        </div>
      </form>
      <div style={{marginTop:12}}>{msg}</div>
    </div>
  )
}
