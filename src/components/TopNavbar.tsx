import React from 'react'
import { useApp } from '../context/AppContext'
import { downloadReport, generateReportContent } from '../utils/downloadReport'

interface TopNavbarProps {
  pageTitle: string
}

export default function TopNavbar({ pageTitle }: TopNavbarProps) {
  const { energyUsage, waterUsage, co2Saved, wasteRecycled, aiStatus } = useApp()

  const handleDownload = () => {
    const content = generateReportContent(energyUsage, waterUsage, co2Saved, wasteRecycled)
    downloadReport(content, 'climate-autopilot-report.txt')
  }

  return (
    <div style={{
      position: 'fixed', top: 0, right: 0, left: 240,
      height: 60, background: 'rgba(10,10,10,0.95)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', alignItems: 'center', padding: '0 24px',
      gap: 16, zIndex: 90, backdropFilter: 'blur(12px)',
      transition: 'left 0.25s ease',
    }}>
      <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 14, fontWeight: 700, color: '#f0f0f0', letterSpacing: 1, flex: 1 }}>
        {pageTitle}
      </h1>

      {/* AI Status */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px', background: 'rgba(255,255,255,0.04)', borderRadius: 20, border: '1px solid rgba(255,255,255,0.08)' }}>
        <span className={`status-dot ${aiStatus}`} />
        <span style={{ fontSize: 12, color: '#8a8a9a' }}>AI {aiStatus}</span>
      </div>

      {/* Download */}
      <button
        onClick={handleDownload}
        style={{
          display: 'flex', alignItems: 'center', gap: 6,
          padding: '7px 14px', background: 'rgba(0,255,204,0.08)',
          border: '1px solid rgba(0,255,204,0.25)', borderRadius: 8,
          color: '#00ffcc', fontSize: 12, fontWeight: 600, cursor: 'pointer',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,255,204,0.15)'}
        onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.background = 'rgba(0,255,204,0.08)'}
      >
        ⬇ Download Report
      </button>

      {/* User */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg, #00ffcc, #00c3ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: '#0a0a0a' }}>
          A
        </div>
        <span style={{ fontSize: 13, color: '#8a8a9a' }}>Admin</span>
      </div>
    </div>
  )
}
