import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: '⚡' },
  { label: 'Energy', path: '/energy', icon: '🔋' },
  { label: 'Water', path: '/water', icon: '💧' },
  { label: 'Waste', path: '/waste', icon: '♻️' },
  { label: 'Digital Twin', path: '/digital-twin', icon: '🧪' },
  { label: 'Behavioral', path: '/behavioral', icon: '🧍' },
  { label: 'Analytics', path: '/analytics', icon: '📊' },
  { label: 'Impact', path: '/impact', icon: '🌍' },
  { label: 'AI Decisions', path: '/ai-decisions', icon: '🤖' },
  { label: 'Chatbot', path: '/chatbot', icon: '💬' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setAuthenticated } = useApp()
  const [collapsed, setCollapsed] = useState(false)

  const width = collapsed ? 60 : 240

  return (
    <div style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width, background: '#0d0d14',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.25s ease',
      zIndex: 100, overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 20 }}>🚀</span>
        {!collapsed && (
          <div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 11, fontWeight: 700, color: '#00ffcc', letterSpacing: 1 }}>CLIMATE</div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 11, fontWeight: 700, color: '#00c3ff', letterSpacing: 1 }}>AUTOPILOT</div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(c => !c)}
          style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#555566', cursor: 'pointer', fontSize: 16, padding: 4 }}
        >
          {collapsed ? '›' : '‹'}
        </button>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
        {navItems.map(item => {
          const active = location.pathname === item.path
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              title={collapsed ? item.label : undefined}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                width: '100%', padding: '10px 10px',
                background: active ? 'rgba(0,255,204,0.08)' : 'transparent',
                border: active ? '1px solid rgba(0,255,204,0.2)' : '1px solid transparent',
                borderRadius: 8, cursor: 'pointer',
                color: active ? '#00ffcc' : '#8a8a9a',
                fontSize: 13, fontWeight: active ? 600 : 400,
                marginBottom: 2, transition: 'all 0.15s',
                textAlign: 'left', whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = '#f0f0f0' }}
              onMouseLeave={e => { if (!active) (e.currentTarget as HTMLButtonElement).style.color = '#8a8a9a' }}
            >
              <span style={{ fontSize: 16, flexShrink: 0 }}>{item.icon}</span>
              {!collapsed && item.label}
            </button>
          )
        })}
      </nav>

      {/* Logout */}
      <div style={{ padding: '12px 8px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <button
          onClick={() => { setAuthenticated(false); navigate('/login') }}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            width: '100%', padding: '10px 10px',
            background: 'transparent', border: '1px solid transparent',
            borderRadius: 8, cursor: 'pointer', color: '#ff4466',
            fontSize: 13, transition: 'all 0.15s', whiteSpace: 'nowrap',
          }}
        >
          <span style={{ fontSize: 16 }}>🚪</span>
          {!collapsed && 'Logout'}
        </button>
      </div>
    </div>
  )
}
