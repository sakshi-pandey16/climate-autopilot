import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

export default function AIControlPanel() {
  const { aiStatus, lastAIAction, aiEnabled, toggleAI } = useApp()
  const [expanded, setExpanded] = useState(true)

  return (
    <div style={{
      position: 'fixed', bottom: 24, right: 24,
      width: expanded ? 260 : 52,
      background: 'rgba(13,13,20,0.95)',
      border: `1px solid ${aiEnabled ? 'rgba(0,255,204,0.3)' : 'rgba(255,255,255,0.08)'}`,
      borderRadius: 12, backdropFilter: 'blur(16px)',
      zIndex: 200, overflow: 'hidden',
      transition: 'all 0.25s ease',
      boxShadow: aiEnabled ? '0 0 20px rgba(0,255,204,0.1)' : 'none',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 14px', cursor: 'pointer' }} onClick={() => setExpanded(e => !e)}>
        <span className={`status-dot ${aiStatus}`} />
        {expanded && (
          <>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#00ffcc', flex: 1, fontFamily: 'Orbitron, sans-serif', letterSpacing: 0.5 }}>AI AUTOPILOT</span>
            <span style={{ fontSize: 10, color: '#555566' }}>{expanded ? '▼' : '▲'}</span>
          </>
        )}
      </div>

      {expanded && (
        <div style={{ padding: '0 14px 14px' }}>
          <div style={{ fontSize: 11, color: '#8a8a9a', marginBottom: 10, lineHeight: 1.5 }}>
            {lastAIAction}
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
            <div style={{ flex: 1, padding: '8px', background: 'rgba(255,255,255,0.04)', borderRadius: 6, textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#555566' }}>STATUS</div>
              <div style={{ fontSize: 11, color: aiEnabled ? '#00ffcc' : '#ff4466', fontWeight: 600, textTransform: 'uppercase' }}>{aiStatus}</div>
            </div>
            <div style={{ flex: 1, padding: '8px', background: 'rgba(255,255,255,0.04)', borderRadius: 6, textAlign: 'center' }}>
              <div style={{ fontSize: 10, color: '#555566' }}>MODE</div>
              <div style={{ fontSize: 11, color: '#00c3ff', fontWeight: 600 }}>AUTO</div>
            </div>
          </div>

          <button
            onClick={toggleAI}
            style={{
              width: '100%', padding: '8px', borderRadius: 6,
              background: aiEnabled ? 'rgba(255,68,102,0.1)' : 'rgba(0,255,204,0.1)',
              border: `1px solid ${aiEnabled ? 'rgba(255,68,102,0.3)' : 'rgba(0,255,204,0.3)'}`,
              color: aiEnabled ? '#ff4466' : '#00ffcc',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
            }}
          >
            {aiEnabled ? '⏸ Pause AI' : '▶ Enable AI'}
          </button>
        </div>
      )}
    </div>
  )
}
