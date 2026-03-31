import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setAuthenticated } = useApp()
  const navigate = useNavigate()

  const handleLogin = () => {
    if (!email || !password) { setError('Please enter email and password.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      setAuthenticated(true)
      navigate('/dashboard')
    }, 800)
  }

  return (
    <div style={{
      minHeight: '100vh', background: '#0a0a0a',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(0,255,204,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,204,0.03) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      {/* Glow orbs */}
      <div style={{ position: 'absolute', top: '20%', left: '15%', width: 300, height: 300, background: 'radial-gradient(circle, rgba(0,255,204,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: '20%', right: '15%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(0,195,255,0.06) 0%, transparent 70%)', borderRadius: '50%' }} />

      <div style={{
        position: 'relative', width: '100%', maxWidth: 420,
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(0,255,204,0.2)',
        borderRadius: 16, padding: 40,
        backdropFilter: 'blur(20px)',
        boxShadow: '0 0 40px rgba(0,255,204,0.05)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, fontWeight: 900, color: '#00ffcc', letterSpacing: 2 }}>CLIMATE</div>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 18, fontWeight: 900, color: '#00c3ff', letterSpacing: 2 }}>AUTOPILOT</div>
          <div style={{ fontSize: 12, color: '#555566', marginTop: 6 }}>AI-Powered Sustainability Control</div>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <label style={{ fontSize: 12, color: '#8a8a9a', display: 'block', marginBottom: 6 }}>EMAIL</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@campus.edu"
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%', padding: '11px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, color: '#f0f0f0', fontSize: 14,
                outline: 'none', transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(0,255,204,0.4)'}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>

          <div>
            <label style={{ fontSize: 12, color: '#8a8a9a', display: 'block', marginBottom: 6 }}>PASSWORD</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
              style={{
                width: '100%', padding: '11px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 8, color: '#f0f0f0', fontSize: 14,
                outline: 'none', transition: 'border-color 0.2s',
              }}
              onFocus={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(0,255,204,0.4)'}
              onBlur={e => (e.target as HTMLInputElement).style.borderColor = 'rgba(255,255,255,0.1)'}
            />
          </div>

          {error && <div style={{ fontSize: 12, color: '#ff4466', padding: '8px 12px', background: 'rgba(255,68,102,0.1)', borderRadius: 6, border: '1px solid rgba(255,68,102,0.2)' }}>{error}</div>}

          <button
            onClick={handleLogin}
            disabled={loading}
            style={{
              width: '100%', padding: '12px',
              background: loading ? 'rgba(0,255,204,0.1)' : 'linear-gradient(135deg, rgba(0,255,204,0.2), rgba(0,195,255,0.2))',
              border: '1px solid rgba(0,255,204,0.4)',
              borderRadius: 8, color: '#00ffcc',
              fontSize: 14, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Orbitron, sans-serif', letterSpacing: 1,
              transition: 'all 0.2s', marginTop: 4,
            }}
          >
            {loading ? 'AUTHENTICATING...' : '⚡ LAUNCH SYSTEM'}
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 11, color: '#555566' }}>
          Demo: any email + password works
        </div>
      </div>
    </div>
  )
}
