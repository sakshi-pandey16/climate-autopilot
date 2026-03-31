import React, { useState } from 'react'

export interface DataPoint {
  label: string
  value: number
  maxValue?: number
}

interface GraphProps {
  data: DataPoint[]
  label: string
  color?: string
  height?: number
  unit?: string
}

export default function Graph({ data, label, color = '#00ffcc', height = 160, unit = '' }: GraphProps) {
  const max = Math.max(...data.map(d => d.maxValue ?? d.value), 1)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div>
      <div style={{ fontSize: 12, color: '#8a8a9a', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
        {label}
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height }}>
        {data.map((d, i) => {
          const pct = (d.value / max) * 100
          const isHovered = hoveredIndex === i
          return (
            <div
              key={i}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, height: '100%', justifyContent: 'flex-end', position: 'relative', cursor: 'pointer' }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {isHovered && (
                <div style={{
                  position: 'absolute', bottom: '100%', left: '50%',
                  transform: 'translateX(-50%)', marginBottom: 8,
                  background: 'rgba(13,13,20,0.97)',
                  border: '1px solid ' + color + '66',
                  borderRadius: 8, padding: '7px 12px',
                  whiteSpace: 'nowrap', zIndex: 50,
                  boxShadow: '0 0 16px ' + color + '33',
                  pointerEvents: 'none',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color, fontFamily: 'Orbitron, sans-serif' }}>
                    {d.value.toLocaleString()}{unit ? ' ' + unit : ''}
                  </div>
                  <div style={{ fontSize: 11, color: '#8a8a9a', marginTop: 2 }}>{d.label}</div>
                  <div style={{ fontSize: 10, color: '#555566', marginTop: 1 }}>{Math.round(pct)}% of peak</div>
                  <div style={{
                    position: 'absolute', bottom: -5, left: '50%',
                    transform: 'translateX(-50%) rotate(45deg)',
                    width: 8, height: 8, background: 'rgba(13,13,20,0.97)',
                    border: '1px solid ' + color + '66', borderTop: 'none', borderLeft: 'none',
                  }} />
                </div>
              )}
              <span style={{ fontSize: 10, color: isHovered ? color : '#8a8a9a', transition: 'color 0.15s', fontWeight: isHovered ? 700 : 400 }}>
                {d.value.toLocaleString()}
              </span>
              <div
                style={{
                  width: '100%',
                  height: pct + '%',
                  minHeight: 4,
                  background: isHovered
                    ? 'linear-gradient(180deg, ' + color + ', ' + color + '88)'
                    : 'linear-gradient(180deg, ' + color + ', ' + color + '44)',
                  borderRadius: '4px 4px 0 0',
                  transition: 'all 0.2s ease',
                  boxShadow: isHovered ? '0 0 16px ' + color + '88, 0 0 4px ' + color : '0 0 8px ' + color + '44',
                  transform: isHovered ? 'scaleX(1.05)' : 'scaleX(1)',
                }}
              />
              <span style={{ fontSize: 10, color: isHovered ? color : '#555566', textAlign: 'center', lineHeight: 1.2, transition: 'color 0.15s', fontWeight: isHovered ? 600 : 400 }}>
                {d.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
