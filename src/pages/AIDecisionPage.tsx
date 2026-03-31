import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

const impactColors: Record<string, string> = { high: '#ff4466', medium: '#ffaa00', low: '#00ffcc' }
const categoryIcons: Record<string, string> = { energy: '⚡', water: '💧', waste: '♻️', behavioral: '🧍' }

export default function AIDecisionPage() {
  const { recommendations, applyRecommendation } = useApp()
  const navigate = useNavigate()

  const handleApply = (id: string, targetRoute: string) => {
    applyRecommendation(id, targetRoute)
    navigate(targetRoute)
  }

  const handleExport = () => {
    const lines = recommendations.map(r =>
      `[${r.impact.toUpperCase()}] ${r.title}\n  ${r.description}\n  Status: ${r.applied ? 'Applied' : 'Pending'}\n  Route: ${r.targetRoute}`
    ).join('\n\n')
    downloadReport(`AI Recommendations Export\n\n${lines}`, 'ai-recommendations.txt')
  }

  const applied = recommendations.filter((r) => r.applied).length
  const pending = recommendations.filter((r) => !r.applied).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Summary */}
      <div className="grid-4">
        {[
          { label: 'Total Recommendations', value: recommendations.length, color: '#00c3ff' },
          { label: 'Applied', value: applied, color: '#00ffcc' },
          { label: 'Pending', value: pending, color: '#ffaa00' },
          { label: 'High Impact', value: recommendations.filter(r => r.impact === 'high').length, color: '#ff4466' },
        ].map(s => (
          <div key={s.label} style={{ padding: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.color, fontFamily: 'Orbitron, sans-serif' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#8a8a9a', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 12 }}>
        <Button label="📥 Export Recommendations" onClick={handleExport} variant="secondary" />
      </div>

      {/* Recommendations list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {recommendations.map(rec => (
          <div key={rec.id} style={{
            padding: '20px', borderRadius: 12,
            background: rec.applied ? 'rgba(0,255,204,0.04)' : 'rgba(255,255,255,0.04)',
            border: `1px solid ${rec.applied ? 'rgba(0,255,204,0.2)' : 'rgba(255,255,255,0.08)'}`,
            transition: 'all 0.2s',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              {/* Category icon */}
              <div style={{ width: 44, height: 44, borderRadius: 10, background: 'rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                {categoryIcons[rec.category]}
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#f0f0f0' }}>{rec.title}</span>
                  <span style={{
                    fontSize: 10, padding: '2px 8px', borderRadius: 4, fontWeight: 700, textTransform: 'uppercase',
                    background: `${impactColors[rec.impact]}18`,
                    color: impactColors[rec.impact],
                    border: `1px solid ${impactColors[rec.impact]}44`,
                  }}>
                    {rec.impact} impact
                  </span>
                  <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.06)', color: '#8a8a9a', textTransform: 'capitalize' }}>
                    {rec.category}
                  </span>
                </div>
                <div style={{ fontSize: 13, color: '#8a8a9a', lineHeight: 1.5 }}>{rec.description}</div>
              </div>

              <div style={{ flexShrink: 0 }}>
                {rec.applied
                  ? <span style={{ fontSize: 12, color: '#00ffcc', fontWeight: 600, padding: '8px 14px', background: 'rgba(0,255,204,0.1)', borderRadius: 8, border: '1px solid rgba(0,255,204,0.2)' }}>✅ Applied</span>
                  : <Button label="Apply →" onClick={() => handleApply(rec.id, rec.targetRoute)} />
                }
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
