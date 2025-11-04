import React from 'react'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, role }) {
  try {
    const company = JSON.parse(localStorage.getItem('company') || 'null')
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    if (role === 'company') {
      if (company && company.token) return children
      return <Navigate to="/login-company" replace />
    }
    if (role === 'user') {
      if (user && user.token) return children
      return <Navigate to="/login-user" replace />
    }
    // default: allow
    return children
  } catch (e) {
    return <Navigate to="/login-user" replace />
  }
}
