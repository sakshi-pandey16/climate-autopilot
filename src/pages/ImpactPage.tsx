import React from 'react'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import { downloadReport, generateReportContent } from '../utils/downloadReport'

export default function ImpactPage() {
  const { energyUsage, waterUsage, co2Saved, wasteRecycled } = useApp()

  const energySaved = Math.max(0, 6000 - energyUsage)
  const waterSaved = Math.max(0, 15000 - waterUsage)
  const treesEquiv = Math.round(co2Saved / 21)
  const carsEquiv = Math.round(co2Saved / 120)

  const handleDownload = () => {
    downloadReport(generateReportContent(energyUsage, waterUsage, co2Saved, wasteRecycled), 'impact-report.txt')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Hero */}
      <div style={{
        padding: '32px', borderRadius: 16, textAlign: 'center',
        background: 'linear-gradient(135deg, rgba(0,255,204,0.06), rgba(0,195,255,0.06), rgba(168,85,247,0.06))',
        border: '1px solid rgba(0,255,204,0.15)',
      }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>🌍</div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 20, fontWeight: 700, color: '#00ffcc', marginBottom: 8 }}>
          Environmental Impact Dashboard
        </div>
        <div style={{ fontSize: 13, color: '#8a8a9a', maxWidth: 500, margin: '0 auto' }}>
          Real-time tracking of your campus's contribution to a sustainable future.
        </div>
        <div style={{ marginTop: 20 }}>
          <Button label="📥 Download Full Report" onClick={handleDownload} />
        </div>
      </div>

      {/* Main metrics */}
      <div className="grid-3">
        {[
          { icon: '⚡', label: 'Energy Saved', value: energySaved.toLocaleString(), unit: 'kWh', sub: `vs 6,000 kWh baseline`, color: '#00ffcc' },
          { icon: '💧', label: 'Water Saved', value: waterSaved.toLocaleString(), unit: 'L', sub: `vs 15,000 L baseline`, color: '#00c3ff' },
          { icon: '🌱', label: 'CO₂ Reduced', value: co2Saved.toLocaleString(), unit: 'kg', sub: `This month`, color: '#a855f7' },
        ].map(m => (
          <div key={m.label} style={{
            padding: 28, borderRadius: 12, textAlign: 'center',
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${m.color}22`,
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${m.color}, transparent)` }} />
            <div style={{ fontSize: 32, marginBottom: 8 }}>{m.icon}</div>
            <div style={{ fontSize: 36, fontWeight: 900, color: m.color, fontFamily: 'Orbitron, sans-serif', lineHeight: 1 }}>
              {m.value}
            </div>
            <div style={{ fontSize: 14, color: '#8a8a9a', marginTop: 4 }}>{m.unit}</div>
            <div style={{ fontSize: 12, color: '#555566', marginTop: 8 }}>{m.label}</div>
            <div style={{ fontSize: 11, color: '#555566', marginTop: 4 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Equivalencies */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20 }}>Real-World Equivalencies</div>
        <div className="grid-4">
          {[
            { icon: '🌳', value: treesEquiv, label: 'Trees planted equivalent', color: '#00ffcc' },
            { icon: '🚗', value: carsEquiv, label: 'Cars off road for a day', color: '#00c3ff' },
            { icon: '🏠', value: Math.round(energySaved / 30), label: 'Homes powered for a day', color: '#a855f7' },
            { icon: '🚿', value: Math.round(waterSaved / 150), label: 'Showers saved', color: '#ffaa00' },
          ].map(eq => (
            <div key={eq.label} style={{ padding: 16, background: 'rgba(255,255,255,0.03)', borderRadius: 10, textAlign: 'center', border: `1px solid ${eq.color}22` }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{eq.icon}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: eq.color, fontFamily: 'Orbitron, sans-serif' }}>{eq.value}</div>
              <div style={{ fontSize: 11, color: '#8a8a9a', marginTop: 6, lineHeight: 1.4 }}>{eq.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Progress to annual goal */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 20 }}>Annual Sustainability Goals</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { label: 'Carbon Neutral by 2030', pct: Math.round(co2Saved / 15000 * 100), color: '#00ffcc' },
            { label: 'Zero Waste Campus', pct: wasteRecycled, color: '#a855f7' },
            { label: 'Renewable Energy 50%', pct: 36, color: '#00c3ff' },
            { label: 'Water Recycling 40%', pct: Math.round((1 - waterUsage / 15000) * 100), color: '#ffaa00' },
          ].map(g => (
            <div key={g.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13, color: '#d0d0d0' }}>{g.label}</span>
                <span style={{ fontSize: 13, color: g.color, fontWeight: 600 }}>{g.pct}%</span>
              </div>
              <div style={{ height: 8, background: 'rgba(255,255,255,0.06)', borderRadius: 4 }}>
                <div style={{ height: '100%', width: `${Math.min(g.pct, 100)}%`, background: `linear-gradient(90deg, ${g.color}, ${g.color}88)`, borderRadius: 4, boxShadow: `0 0 8px ${g.color}44`, transition: 'width 0.6s ease' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
