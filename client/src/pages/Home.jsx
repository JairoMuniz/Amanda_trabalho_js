import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api'

export default function Home(){
  const [promos, setPromos] = useState([])
  const images = ['pizza.svg','burger.svg','icecream.svg','sushi.svg','coffee.svg','salad.svg']
  useEffect(()=>{
    let mounted = true
    const load = async ()=>{
      try {
        const res = await api.get('/promotions')
        if(mounted) setPromos(res.data || [])
      } catch(e){
        // ignore
      }
    }
    load()
    return ()=>{ mounted=false }
  },[])

  return (
    <div className="home-page">
      <section className="hero card" style={{display:'flex',alignItems:'center',gap:24}}>
        <div style={{flex:1}}>
          <h1 style={{fontSize:40,margin:0}}>Promos'day — Ofertas que encantam</h1>
          <p style={{color:'#555',marginTop:10}}>Descubra descontos e promoções das melhores lojas. Cadastre-se como usuário para ver e salvar ofertas ou cadastre sua empresa para publicar promoções.</p>
          <div style={{marginTop:14}}>
            <Link to="/register-user" className="btn" style={{marginRight:8}}>Cadastre-se</Link>
            <Link to="/register-company" className="btn secondary">Sou empresa</Link>
          </div>
        </div>
        <div style={{width:520,maxWidth:'48%'}}>
          <div className="hero-image-wrap">
            {/* tenta usar imagem hero.png em public/images; se não existir, faz fallback para /logo.png */}
            <img
              className="hero-image"
              src="/images/hero.png"
              alt="Promo"
              onError={(e)=>{ e.target.onerror = null; e.target.src='/logo.png' }}
            />
          </div>
        </div>
      </section>

      <section style={{marginTop:18}}>
        <h2 style={{marginBottom:8}}>Principais promoções</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14}}>
          {promos.slice(0,6).map((p,i)=> {
            const img = `/images/${images[i % images.length]}`
            // demo discount percent (for visual badge)
            const discount = [10,15,20,25,30,40][i % 6]
            return (
            <div className="card" key={p.id}>
              <div style={{display:'flex',gap:12,alignItems:'center'}}>
                <div style={{position:'relative'}}>
                  <img src={img} alt="food" style={{width:96,height:96,objectFit:'cover',borderRadius:10}}/>
                  <div style={{position:'absolute',top:8,left:8}} className="badge">-{discount}%</div>
                </div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700}}>{p.title}</div>
                  <div style={{color:'#666',fontSize:13}}>{p.company_name}</div>
                </div>
                <div style={{fontWeight:700,color:'var(--brand)'}}>{p.price? `R$ ${p.price}`: ''}</div>
              </div>
              <p style={{marginTop:8,color:'#444'}}>{p.description}</p>
            </div>
          )})}
        </div>
      </section>

      <section style={{marginTop:24}} className="card">
        <h3>Como funciona</h3>
        <div style={{display:'flex',gap:12,marginTop:12,flexWrap:'wrap'}}>
          <div style={{flex:'1 1 220px'}}>
            <strong>Encontre ofertas</strong>
            <div style={{color:'#666'}}>Navegue por promoções atualizadas por lojas próximas e online.</div>
          </div>
          <div style={{flex:'1 1 220px'}}>
            <strong>Publique promoções</strong>
            <div style={{color:'#666'}}>Empresas podem criar campanhas com preço, validade e imagem.</div>
          </div>
          <div style={{flex:'1 1 220px'}}>
            <strong>Receba alertas</strong>
            <div style={{color:'#666'}}>Admins recebem alertas de segurança (replay tokens, etc.) e monitoram a plataforma.</div>
          </div>
        </div>
      </section>
    </div>
  )
}
