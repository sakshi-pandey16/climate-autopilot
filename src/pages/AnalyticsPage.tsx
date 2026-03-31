import React, { useState } from 'react'
import Graph from '../components/Graph'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'
import { downloadReport, generateReportContent } from '../utils/downloadReport'

const monthlyEnergy = [
  { label: 'Jul', value: 5800 }, { label: 'Aug', value: 6100 }, { label: 'Sep', value: 5600 },
  { label: 'Oct', value: 5200 }, { label: 'Nov', value: 4900 }, { label: 'Dec', value: 4600 },
]
const monthlyWater = [
  { label: 'Jul', value: 14200 }, { label: 'Aug', value: 15100 }, { label: 'Sep', value: 13800 },
  { label: 'Oct', value: 13200 }, { label: 'Nov', value: 12800 }, { label: 'Dec', value: 12400 },
]
const monthlyCO2 = [
  { label: 'Jul', value: 820 }, { label: 'Aug', value: 900 }, { label: 'Sep', value: 980 },
  { label: 'Oct', value: 1050 }, { label: 'Nov', value: 1140 }, { label: 'Dec', value: 1240 },
]

const insights = [
  { icon: '📉', text: 'Energy consumption has decreased 21% over the past 6 months, exceeding the 15% annual target.', color: '#00ffcc' },
  { icon: '💧', text: 'Water usage peaked in August due to irrigation. Smart scheduling reduced September usage by 9%.', color: '#00c3ff' },
  { icon: '🌱', text: 'CO₂ savings are on track to reach 1,500 kg by end of Q1, a 20% improvement year-over-year.', color: '#a855f7' },
  { icon: '⚡', text: 'Solar panel contribution increased to 18% of total energy supply, up from 11% last year.', color: '#ffaa00' },
  { icon: '♻️', text: 'Recycling rate improved from 52% to 67% following the introduction of organic waste bins.', color: '#00ffcc' },
]

export default function AnalyticsPage() {
  const { energyUsage, waterUsage, co2Saved, wasteRecycled } = useApp()
  const [insightsGenerated, setInsightsGenerated] = useState(false)
  const [message, setMessage] = useState('')

  const handleGenerateInsights = () => {
    setInsightsGenerated(true)
    setMessage('🤖 AI has analyzed 6 months of data and generated 5 key insights.')
  }

  const handleExport = () => {
    const content = generateReportContent(energyUsage, waterUsage, co2Saved, wasteRecycled)
    downloadReport(content, 'analytics-report.txt')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Actions */}
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Button label="🤖 Generate Insights" onClick={handleGenerateInsights} />
        <Button label="📥 Export Report" onClick={handleExport} variant="secondary" />
      </div>

      {message && (
        <div style={{ padding: '12px 16px', background: 'rgba(0,255,204,0.08)', border: '1px solid rgba(0,255,204,0.2)', borderRadius: 8, fontSize: 13, color: '#00ffcc' }}>
          {message}
        </div>
      )}

      {/* Graphs */}
      <div className="grid-3">
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
          <Graph data={monthlyEnergy} label="Energy (kWh) – 6 Months" color="#00ffcc" height={140} />
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
          <Graph data={monthlyWater} label="Water (L) – 6 Months" color="#00c3ff" height={140} />
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 20 }}>
          <Graph data={monthlyCO2} label="CO₂ Saved (kg) – 6 Months" color="#a855f7" height={140} />
        </div>
      </div>

      {/* Performance table */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Performance vs Targets</div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr>
                {['Metric', 'Current', 'Target', 'Progress', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', color: '#555566', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { metric: 'Energy Reduction', current: `${Math.round((1 - energyUsage / 6000) * 100)}%`, target: '20%', pct: Math.round((1 - energyUsage / 6000) * 100) / 20 * 100, ok: true },
                { metric: 'Water Savings', current: `${Math.round((1 - waterUsage / 15000) * 100)}%`, target: '25%', pct: Math.round((1 - waterUsage / 15000) * 100) / 25 * 100, ok: false },
                { metric: 'CO₂ Saved', current: `${co2Saved} kg`, target: '1,500 kg', pct: co2Saved / 1500 * 100, ok: false },
                { metric: 'Recycling Rate', current: `${wasteRecycled}%`, target: '80%', pct: wasteRecycled / 80 * 100, ok: false },
              ].map(row => (
                <tr key={row.metric}>
                  <td style={{ padding: '10px 12px', color: '#d0d0d0' }}>{row.metric}</td>
                  <td style={{ padding: '10px 12px', color: '#00ffcc', fontWeight: 600 }}>{row.current}</td>
                  <td style={{ padding: '10px 12px', color: '#8a8a9a' }}>{row.target}</td>
                  <td style={{ padding: '10px 12px', minWidth: 120 }}>
                    <div style={{ height: 6, background: 'rgba(255,255,255,0.06)', borderRadius: 3 }}>
                      <div style={{ height: '100%', width: `${Math.min(row.pct, 100)}%`, background: row.pct >= 100 ? '#00ffcc' : '#00c3ff', borderRadius: 3 }} />
                    </div>
                  </td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4, background: row.pct >= 100 ? 'rgba(0,255,204,0.1)' : 'rgba(0,195,255,0.1)', color: row.pct >= 100 ? '#00ffcc' : '#00c3ff' }}>
                      {row.pct >= 100 ? '✅ Met' : `${Math.round(row.pct)}%`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Insights */}
      {insightsGenerated && (
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>🤖 AI-Generated Insights</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {insights.map((ins, i) => (
              <div key={i} style={{ display: 'flex', gap: 12, padding: '12px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, borderLeft: `2px solid ${ins.color}` }}>
                <span style={{ fontSize: 18 }}>{ins.icon}</span>
                <span style={{ fontSize: 13, color: '#d0d0d0', lineHeight: 1.5 }}>{ins.text}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
