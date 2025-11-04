import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import RegisterUser from './pages/RegisterUser'
import RegisterCompany from './pages/RegisterCompany'
import LoginUser from './pages/LoginUser'
import LoginCompany from './pages/LoginCompany'
import Promotions from './pages/Promotions'
import Home from './pages/Home'
import CompanyPanel from './pages/CompanyPanel'
import AdminAlerts from './pages/AdminAlerts'
import ProtectedRoute from './components/ProtectedRoute'
import Header from './components/Header'
import Footer from './components/Footer'
import './styles.css'

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register-user" element={<RegisterUser />} />
          <Route path="/register-company" element={<RegisterCompany />} />
          <Route path="/login-user" element={<LoginUser />} />
          <Route path="/login-company" element={<LoginCompany />} />
          <Route path="/company-panel" element={<ProtectedRoute role="company"><CompanyPanel /></ProtectedRoute>} />
          <Route path="/admin" element={<AdminAlerts />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
