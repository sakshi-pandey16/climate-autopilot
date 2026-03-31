import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Button from '../components/Button'

const activityFeed = [
  { time: '2 min ago', msg: 'AI optimized HVAC in Building A', icon: '⚡', color: '#00ffcc' },
  { time: '8 min ago', msg: 'Leak sensor alert resolved – Zone B', icon: '💧', color: '#00c3ff' },
  { time: '15 min ago', msg: 'Solar panels output: 4.2 kW', icon: '☀️', color: '#ffaa00' },
  { time: '22 min ago', msg: 'Recycling rate reached 67%', icon: '♻️', color: '#a855f7' },
  { time: '1 hr ago', msg: 'Green Commute Challenge launched', icon: '🚲', color: '#00ffcc' },
  { time: '2 hr ago', msg: 'Monthly CO₂ report generated', icon: '🌍', color: '#00c3ff' },
]

export default function DashboardPage() {
  const { energyUsage, waterUsage, co2Saved, wasteRecycled, aiStatus, optimizeEnergy } = useApp()
  const navigate = useNavigate()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Status banner */}
      <div style={{
        padding: '14px 20px', borderRadius: 10,
        background: 'linear-gradient(135deg, rgba(0,255,204,0.06), rgba(0,195,255,0.06))',
        border: '1px solid rgba(0,255,204,0.15)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <span className={`status-dot ${aiStatus}`} />
        <span style={{ fontSize: 13, color: '#00ffcc', fontWeight: 600 }}>Campus Systems Online</span>
        <span style={{ fontSize: 12, color: '#8a8a9a', marginLeft: 8 }}>All 6 subsystems operational · AI Autopilot active</span>
        <div style={{ marginLeft: 'auto' }}>
          <Button label="Run Full Optimization" onClick={optimizeEnergy} icon="⚡" />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <Card title="Energy Usage" value={energyUsage} unit="kWh" trend="down" accent="green" />
        <Card title="Water Usage" value={waterUsage} unit="L" trend="down" accent="blue" />
        <Card title="CO₂ Saved" value={co2Saved} unit="kg" trend="up" accent="green" />
        <Card title="Recycling Rate" value={`${wasteRecycled}%`} trend="up" accent="purple" />
      </div>

      {/* Quick nav cards */}
      <div className="grid-3">
        {[
          { label: 'Energy', path: '/energy', icon: '🔋', desc: 'Monitor & optimize energy load', color: '#00ffcc' },
          { label: 'Water', path: '/water', icon: '💧', desc: 'Track usage & leak alerts', color: '#00c3ff' },
          { label: 'Waste', path: '/waste', icon: '♻️', desc: 'Recycling & waste analytics', color: '#a855f7' },
          { label: 'Digital Twin', path: '/digital-twin', icon: '🧪', desc: 'Simulate campus scenarios', color: '#00ffcc' },
          { label: 'AI Decisions', path: '/ai-decisions', icon: '🤖', desc: 'Review AI recommendations', color: '#00c3ff' },
          { label: 'Impact', path: '/impact', icon: '🌍', desc: 'Environmental impact report', color: '#a855f7' },
        ].map(item => (
          <div
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              padding: 20, borderRadius: 12, cursor: 'pointer',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.borderColor = `${item.color}44`
              el.style.background = 'rgba(255,255,255,0.07)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLDivElement
              el.style.borderColor = 'rgba(255,255,255,0.08)'
              el.style.background = 'rgba(255,255,255,0.04)'
            }}
          >
            <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, color: item.color, marginBottom: 4 }}>{item.label}</div>
            <div style={{ fontSize: 12, color: '#8a8a9a' }}>{item.desc}</div>
          </div>
        ))}
      </div>

      {/* Activity Feed */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Live Activity Feed</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {activityFeed.map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'rgba(255,255,255,0.02)', borderRadius: 8, borderLeft: `2px solid ${item.color}` }}>
              <span style={{ fontSize: 16 }}>{item.icon}</span>
              <span style={{ fontSize: 13, color: '#d0d0d0', flex: 1 }}>{item.msg}</span>
              <span style={{ fontSize: 11, color: '#555566' }}>{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
