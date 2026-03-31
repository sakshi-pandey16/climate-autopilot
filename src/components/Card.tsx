import React from 'react'

interface CardProps {
  title?: string
  value?: string | number
  unit?: string
  trend?: 'up' | 'down' | 'neutral'
  children?: React.ReactNode
  className?: string
  accent?: 'green' | 'blue' | 'purple' | 'red'
  style?: React.CSSProperties
}

const accentColors = {
  green: '#00ffcc',
  blue: '#00c3ff',
  purple: '#a855f7',
  red: '#ff4466',
}

export default function Card({ title, value, unit, trend, children, accent = 'green', style }: CardProps) {
  const color = accentColors[accent]
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'
  const trendColor = trend === 'down' ? '#00ffcc' : trend === 'up' ? '#ff4466' : '#8a8a9a'

  return (
    <div style={{
      background: 'rgba(255,255,255,0.04)',
      border: `1px solid rgba(255,255,255,0.08)`,
      borderRadius: 12,
      padding: 20,
      transition: 'all 0.2s',
      position: 'relative',
      overflow: 'hidden',
      ...style,
    }}
    onMouseEnter={e => {
      const el = e.currentTarget as HTMLDivElement
      el.style.borderColor = `${color}44`
      el.style.background = 'rgba(255,255,255,0.06)'
    }}
    onMouseLeave={e => {
      const el = e.currentTarget as HTMLDivElement
      el.style.borderColor = 'rgba(255,255,255,0.08)'
      el.style.background = 'rgba(255,255,255,0.04)'
    }}
    >
      {/* accent bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${color}, transparent)` }} />

      {title && (
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
          {title}
        </div>
      )}

      {value !== undefined && (
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
          <span style={{ fontSize: 28, fontWeight: 700, color, fontFamily: 'Orbitron, sans-serif' }}>
            {typeof value === 'number' ? value.toLocaleString() : value}
          </span>
          {unit && <span style={{ fontSize: 13, color: '#8a8a9a' }}>{unit}</span>}
          {trend && <span style={{ fontSize: 13, color: trendColor, marginLeft: 4 }}>{trendIcon}</span>}
        </div>
      )}

      {children}
    </div>
  )
}
