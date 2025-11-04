import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import api from '../api'

const API = 'http://localhost:4000'

export default function CompanyPanel() {
  const navigate = useNavigate()
  const stored = localStorage.getItem('company')
  const company = stored ? JSON.parse(stored) : null

  useEffect(() => {
    if (!company) {
      // redireciona para login da empresa se não autenticado
      navigate('/login-company')
    }
  }, [company, navigate])
  const [form, setForm] = useState({ title: '', description: '', price: '', valid_until: '' })
  const [msg, setMsg] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if (!company) return setMsg('Faça login como empresa para criar promoções.')
    try {
  const body = { title: form.title, description: form.description, price: parseFloat(form.price) || null, valid_until: form.valid_until }
  const resp = await api.post('/promotions', body)
      setMsg('Promoção criada: ' + resp.data.title)
      setForm({ title: '', description: '', price: '', valid_until: '' })
    } catch (err) {
      setMsg(err.response?.data?.error || err.message)
    }
  }

  const logout = () => {
    // revoke refresh token if present
    try {
      const stored = JSON.parse(localStorage.getItem('company') || 'null')
      if (stored && stored.refresh) {
        axios.post('http://localhost:4000/logout', { refresh: stored.refresh })
      }
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('company')
    setMsg('Desconectado.')
    window.location.reload()
  }

  return (
    <div className="card">
      <h2>Painel da Empresa</h2>
      {company ? <div>Logado como: <strong>{company.email}</strong> (ID {company.id})</div> : <div>Redirecionando para login...</div>}
      <form onSubmit={submit} style={{ marginTop: 12 }}>
        <div>
          <label>Título</label>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        </div>
        <div>
          <label>Descrição</label>
          <input value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        </div>
        <div>
          <label>Preço</label>
          <input value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
        </div>
        <div>
          <label>Validade (YYYY-MM-DD)</label>
          <input value={form.valid_until} onChange={e => setForm({ ...form, valid_until: e.target.value })} />
        </div>
        <div style={{marginTop:12}}>
          <button className="btn" type="submit">Criar Promoção</button>
          <button className="btn secondary" type="button" onClick={logout} style={{ marginLeft: 8 }}>Logout</button>
        </div>
      </form>
      <div style={{ marginTop: 12 }}>{msg}</div>
    </div>
  )
}
