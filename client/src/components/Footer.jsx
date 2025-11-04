import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="footer-inner" style={{maxWidth:1100,margin:'0 auto'}}>
        <div className="footer-top">
          <div className="footer-brand">
            <img className="footer-logo" src="/logo.png" alt="Promos'day" onError={(e)=>{ e.target.style.display='none' }} />
            <div style={{marginLeft:12}}>
              <div style={{fontWeight:700,color:'var(--brand)'}}>Promos'day</div>
                <div style={{color:'#666',marginTop:6}}>Sua plataforma para comida deliciosa, entregue rapidamente.</div>
              <div style={{marginTop:10,display:'flex',gap:8}}>
                <a href="#" aria-label="facebook" className="social"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07C2 17.09 5.66 21.2 10.44 22v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.9h-2.3V22C18.34 21.2 22 17.09 22 12.07z" fill="#3b5998"/></svg></a>
                <a href="#" aria-label="twitter" className="social"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 5.92c-.64.28-1.32.47-2.04.55.73-.44 1.28-1.14 1.54-1.98-.69.41-1.45.7-2.26.86A3.48 3.48 0 0 0 12.1 8.4c0 .27.03.53.09.78C8.07 9.06 4.58 7.1 2.28 4.05c-.3.52-.47 1.12-.47 1.76 0 1.22.62 2.3 1.57 2.93-.58-.02-1.13-.18-1.61-.44v.04c0 1.7 1.21 3.12 2.82 3.44-.29.08-.6.12-.92.12-.23 0-.45-.02-.67-.06.46 1.44 1.8 2.49 3.39 2.52A6.98 6.98 0 0 1 2 19.54 9.85 9.85 0 0 0 7.19 21c8.3 0 12.85-7.02 12.85-13.11 0-.2 0-.4-.02-.6.88-.66 1.64-1.48 2.24-2.42-.8.36-1.65.6-2.55.71z" fill="#1DA1F2"/></svg></a>
                <a href="#" aria-label="instagram" className="social"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 6.5A4.5 4.5 0 1 0 16.5 13 4.5 4.5 0 0 0 12 8.5zm6.5-3.7a1.2 1.2 0 1 0 1.2 1.2 1.2 1.2 0 0 0-1.2-1.2z" fill="#E1306C"/></svg></a>
              </div>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <div className="footer-col-title">Empresa</div>
              <Link to="#">Sobre nós</Link>
              <Link to="#">Carreiras</Link>
              <Link to="#">Blog</Link>
              <Link to="#">Imprensa</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Atendimento</div>
              <Link to="#">Central de Ajuda</Link>
              <Link to="#">Devoluções</Link>
              <Link to="#">Cartões Presente</Link>
              <Link to="#">Contato</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Legal</div>
              <Link to="#">Política de Privacidade</Link>
              <Link to="#">Termos de Serviço</Link>
              <Link to="#">Política de Cookies</Link>
            </div>
            <div className="footer-col">
              <div className="footer-col-title">Parcerias</div>
              <Link to="#">Para Restaurantes</Link>
              <Link to="#">Para Entregadores</Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="copyright">© {new Date().getFullYear()} Promos'day. Todos os direitos reservados.</div>
          <div className="apps">
            <a href="#" className="app-badge store-link" aria-label="Disponível no Google Play" style={{display:'inline-block'}}>
              {/* Google Play badge (inline SVG) */}
              <svg width="152" height="48" viewBox="0 0 152 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect rx="8" width="152" height="48" fill="#000"/>
                <g fill="#fff" fontFamily="Inter, Arial, sans-serif">
                  <text x="56" y="18" fontSize="9" fontWeight="700">DISPONÍVEL NO</text>
                  <text x="56" y="34" fontSize="14" fontWeight="700">Google Play</text>
                </g>
                <g transform="translate(12,8) scale(0.9)">
                  <path d="M0 0 L24 12 L0 24 Z" fill="#3ddc84"/>
                </g>
              </svg>
            </a>
            <a href="#" className="app-badge store-link" aria-label="Disponível na App Store" style={{display:'inline-block'}}>
              {/* App Store badge (inline SVG) */}
              <svg width="152" height="48" viewBox="0 0 152 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <rect rx="8" width="152" height="48" fill="#000"/>
                <g fill="#fff" fontFamily="Inter, Arial, sans-serif">
                  <text x="56" y="18" fontSize="9" fontWeight="700">BAIXE NA</text>
                  <text x="56" y="34" fontSize="14" fontWeight="700">App Store</text>
                </g>
                <g transform="translate(12,6) scale(0.9)">
                  <path d="M12 0c3 0 5 2 6 4 1 2 1 4 0 6-1 2-3 4-6 4s-5-2-6-4c-1-2-1-4 0-6 1-2 3-4 6-4z" fill="#fff"/>
                </g>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
