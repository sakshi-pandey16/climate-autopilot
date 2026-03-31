import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Graph from '../components/Graph'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

const weeklyData = [
  { label: 'Mon', value: 1800 },
  { label: 'Tue', value: 1650 },
  { label: 'Wed', value: 2100 },
  { label: 'Thu', value: 1900 },
  { label: 'Fri', value: 1750 },
  { label: 'Sat', value: 1200 },
  { label: 'Sun', value: 1000 },
]

export default function WaterPage() {
  const { waterUsage, optimizeWater, aiStatus } = useApp()
  const [leakFixed, setLeakFixed] = useState(false)
  const [graphData, setGraphData] = useState(weeklyData)
  const [message, setMessage] = useState('')

  const handleOptimize = () => {
    optimizeWater()
    setMessage('💧 Adjusting irrigation schedules and flow rates...')
    setGraphData(prev => prev.map(d => ({ ...d, value: Math.round(d.value * 0.88) })))
    setTimeout(() => setMessage('✅ Water usage optimized. Estimated savings: 1,200 L/day.'), 1600)
  }

  const handleFixLeak = () => {
    setLeakFixed(true)
    setMessage('🔧 Leak repair order dispatched to maintenance team.')
  }

  const handleExport = () => {
    const rows = graphData.map(d => `${d.label},${d.value}`).join('\n')
    downloadReport(`Water Usage Export\nDay,Liters\n${rows}`, 'water-data.csv')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Leak Alert */}
      {!leakFixed && (
        <div style={{
          padding: '14px 20px', borderRadius: 10,
          background: 'rgba(255,170,0,0.08)', border: '1px solid rgba(255,170,0,0.3)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <span style={{ fontSize: 20 }}>⚠️</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#ffaa00' }}>Leak Detected – Zone B, Pipe 3</div>
            <div style={{ fontSize: 12, color: '#8a8a9a' }}>Estimated loss: 800 L/day · Sensor confidence: 94%</div>
          </div>
          <Button label="Fix Leak" onClick={handleFixLeak} variant="danger" icon="🔧" />
        </div>
      )}

      {/* KPIs */}
      <div className="grid-4">
        <Card title="Daily Usage" value={waterUsage} unit="L" trend="down" accent="blue" />
        <Card title="Baseline" value="15,000" unit="L" trend="neutral" accent="blue" />
        <Card title="Savings Today" value={`${Math.round((1 - waterUsage / 15000) * 100)}%`} trend="up" accent="green" />
        <Card title="Leak Risk" value={leakFixed ? 'Low' : 'Medium'} accent={leakFixed ? 'green' : 'red'} />
      </div>

      {/* Graph */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <Graph data={graphData} label="Weekly Water Consumption (Liters)" color="#00c3ff" height={180} />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button label="💧 Optimize Usage" onClick={handleOptimize} disabled={aiStatus === 'optimizing'} />
        <Button label="📥 Export Data" onClick={handleExport} variant="secondary" />
      </div>

      {message && (
        <div style={{ padding: '12px 16px', background: 'rgba(0,195,255,0.08)', border: '1px solid rgba(0,195,255,0.2)', borderRadius: 8, fontSize: 13, color: '#00c3ff' }}>
          {message}
        </div>
      )}

      {/* Zone usage */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Zone Water Usage</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { zone: 'Irrigation – Grounds', pct: 40, color: '#00c3ff' },
            { zone: 'Restrooms & Facilities', pct: 30, color: '#00ffcc' },
            { zone: 'Cafeteria & Kitchen', pct: 18, color: '#a855f7' },
            { zone: 'Labs & Research', pct: 12, color: '#ffaa00' },
          ].map(z => (
            <div key={z.zone}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: '#d0d0d0' }}>{z.zone}</span>
                <span style={{ fontSize: 12, color: z.color, fontWeight: 600 }}>{z.pct}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${z.pct}%`, background: z.color, borderRadius: 3, boxShadow: `0 0 6px ${z.color}66` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
