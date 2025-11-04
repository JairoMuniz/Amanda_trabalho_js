import React, { useEffect, useState } from 'react'
import axios from 'axios'
import api from '../api'

const API = 'http://localhost:4000'

export default function Promotions() {
  const [items, setItems] = useState([])

  useEffect(() => {
    api.get('/promotions').then(r => setItems(r.data)).catch(console.error)
  }, [])

  return (
    <div>
      <h2>Promoções</h2>
      {items.length === 0 && <div className="card">Nenhuma promoção encontrada.</div>}
      <div>
        {items.map(it => (
          <div key={it.id} className="card promo-item">
            <div style={{flex:1}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
                <strong>{it.title}</strong>
                <div className="meta">{it.company_name}</div>
              </div>
              <div style={{marginTop:8}}>{it.description}</div>
              <div className="meta" style={{marginTop:8}}>Validade: {it.valid_until}</div>
            </div>
            <div style={{minWidth:120,textAlign:'right'}}>
              <div style={{fontSize:18,color:'var(--red-600)'}}>{it.price ? `R$ ${it.price}` : ''}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
