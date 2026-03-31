import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Graph from '../components/Graph'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

const wasteData = [
  { label: 'Mon', value: 420 },
  { label: 'Tue', value: 380 },
  { label: 'Wed', value: 510 },
  { label: 'Thu', value: 460 },
  { label: 'Fri', value: 490 },
  { label: 'Sat', value: 280 },
  { label: 'Sun', value: 200 },
]

const suggestions = [
  { icon: '🗑️', title: 'Add Organic Bins to Cafeteria', impact: '+15% recycling', color: '#00ffcc' },
  { icon: '📦', title: 'Switch to Compostable Packaging', impact: '-200 kg/month', color: '#00c3ff' },
  { icon: '🔄', title: 'E-Waste Collection Drive', impact: '50 kg diverted', color: '#a855f7' },
  { icon: '📋', title: 'Waste Audit – Building B', impact: 'Identify 30% reduction', color: '#ffaa00' },
]

export default function WastePage() {
  const { wasteRecycled } = useApp()
  const [applied, setApplied] = useState<number[]>([])
  const [message, setMessage] = useState('')

  const handleApply = (i: number) => {
    setApplied(prev => [...prev, i])
    setMessage(`✅ "${suggestions[i].title}" has been scheduled for implementation.`)
  }

  const handleExport = () => {
    const rows = wasteData.map(d => `${d.label},${d.value}`).join('\n')
    downloadReport(`Waste Data Export\nDay,kg\n${rows}`, 'waste-data.csv')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPIs */}
      <div className="grid-4">
        <Card title="Total Waste" value="2,740" unit="kg/wk" trend="down" accent="purple" />
        <Card title="Recycled" value={`${wasteRecycled}%`} trend="up" accent="green" />
        <Card title="Landfill Diverted" value="1,836" unit="kg" trend="up" accent="blue" />
        <Card title="Target" value="80%" trend="neutral" accent="purple" />
      </div>

      {/* Graph */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <Graph data={wasteData} label="Weekly Waste Generation (kg)" color="#a855f7" height={180} />
      </div>

      {/* Waste composition */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Waste Composition</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {[
            { label: 'Organic', pct: 38, color: '#00ffcc' },
            { label: 'Paper', pct: 22, color: '#00c3ff' },
            { label: 'Plastic', pct: 18, color: '#a855f7' },
            { label: 'Metal', pct: 10, color: '#ffaa00' },
            { label: 'Glass', pct: 7, color: '#00ffcc' },
            { label: 'Other', pct: 5, color: '#555566' },
          ].map(w => (
            <div key={w.label} style={{ flex: '1 1 120px', padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, textAlign: 'center', border: `1px solid ${w.color}22` }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: w.color, fontFamily: 'Orbitron, sans-serif' }}>{w.pct}%</div>
              <div style={{ fontSize: 11, color: '#8a8a9a', marginTop: 4 }}>{w.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggestions */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1 }}>Recycling Suggestions</div>
          <Button label="📥 Export Data" onClick={handleExport} variant="ghost" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {suggestions.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: `1px solid ${applied.includes(i) ? s.color + '44' : 'rgba(255,255,255,0.06)'}` }}>
              <span style={{ fontSize: 20 }}>{s.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, color: '#d0d0d0', fontWeight: 500 }}>{s.title}</div>
                <div style={{ fontSize: 11, color: s.color, marginTop: 2 }}>Impact: {s.impact}</div>
              </div>
              {applied.includes(i)
                ? <span style={{ fontSize: 12, color: '#00ffcc' }}>✅ Applied</span>
                : <Button label="Apply" onClick={() => handleApply(i)} variant="secondary" />
              }
            </div>
          ))}
        </div>
      </div>

      {message && (
        <div style={{ padding: '12px 16px', background: 'rgba(0,255,204,0.08)', border: '1px solid rgba(0,255,204,0.2)', borderRadius: 8, fontSize: 13, color: '#00ffcc' }}>
          {message}
        </div>
      )}
    </div>
  )
}
