import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Card from '../components/Card'
import Graph from '../components/Graph'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

const baseData = [
  { label: 'Mon', value: 520 },
  { label: 'Tue', value: 480 },
  { label: 'Wed', value: 610 },
  { label: 'Thu', value: 540 },
  { label: 'Fri', value: 490 },
  { label: 'Sat', value: 320 },
  { label: 'Sun', value: 280 },
]

export default function EnergyPage() {
  const { energyUsage, optimizeEnergy, aiStatus } = useApp()
  const navigate = useNavigate()
  const [graphData, setGraphData] = useState(baseData)
  const [optimized, setOptimized] = useState(false)
  const [message, setMessage] = useState('')

  const handleOptimize = () => {
    optimizeEnergy()
    setOptimized(true)
    setMessage('⚡ AI is redistributing load across all zones...')
    setGraphData(prev => prev.map(d => ({ ...d, value: Math.round(d.value * (0.82 + Math.random() * 0.08)) })))
    setTimeout(() => setMessage('✅ Load optimization complete. Savings applied.'), 1600)
  }

  const handleExport = () => {
    const rows = graphData.map(d => `${d.label},${d.value}`).join('\n')
    downloadReport(`Energy Usage Export\nDay,kWh\n${rows}`, 'energy-data.csv')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPIs */}
      <div className="grid-4">
        <Card title="Current Usage" value={energyUsage} unit="kWh" trend="down" accent="green" />
        <Card title="Peak Demand" value="6,200" unit="kWh" trend="neutral" accent="blue" />
        <Card title="Solar Output" value="4.2" unit="kW" trend="up" accent="green" />
        <Card title="Grid Savings" value={`${Math.round((1 - energyUsage / 6200) * 100)}%`} trend="up" accent="purple" />
      </div>

      {/* Graph */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <Graph data={graphData} label="Weekly Energy Consumption (kWh)" color="#00ffcc" height={180} />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button label="⚡ Optimize Load" onClick={handleOptimize} disabled={aiStatus === 'optimizing'} />
        <Button label="🧪 Simulate" onClick={() => navigate('/digital-twin')} variant="secondary" />
        <Button label="📥 Export Data" onClick={handleExport} variant="secondary" />
      </div>

      {message && (
        <div style={{ padding: '12px 16px', background: 'rgba(0,255,204,0.08)', border: '1px solid rgba(0,255,204,0.2)', borderRadius: 8, fontSize: 13, color: '#00ffcc' }}>
          {message}
        </div>
      )}

      {/* Zone breakdown */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Zone Breakdown</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { zone: 'Building A – Offices', pct: optimized ? 28 : 35, color: '#00ffcc' },
            { zone: 'Building B – Labs', pct: optimized ? 22 : 28, color: '#00c3ff' },
            { zone: 'Cafeteria & Common', pct: optimized ? 18 : 20, color: '#a855f7' },
            { zone: 'HVAC Systems', pct: optimized ? 20 : 12, color: '#ffaa00' },
            { zone: 'Lighting', pct: optimized ? 12 : 5, color: '#00ffcc' },
          ].map(z => (
            <div key={z.zone}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: '#d0d0d0' }}>{z.zone}</span>
                <span style={{ fontSize: 12, color: z.color, fontWeight: 600 }}>{z.pct}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
                <div style={{ height: '100%', width: `${z.pct}%`, background: z.color, borderRadius: 3, transition: 'width 0.6s ease', boxShadow: `0 0 6px ${z.color}66` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
