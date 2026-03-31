import React, { useState } from 'react'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

const leaderboard = [
  { rank: 1, name: 'Dr. Sarah Chen', dept: 'Engineering', score: 2840, badge: '🏆' },
  { rank: 2, name: 'Prof. James Liu', dept: 'Sciences', score: 2610, badge: '🥈' },
  { rank: 3, name: 'Maria Santos', dept: 'Admin', score: 2390, badge: '🥉' },
  { rank: 4, name: 'Alex Kim', dept: 'IT', score: 2150, badge: '⭐' },
  { rank: 5, name: 'Dr. Priya Patel', dept: 'Research', score: 1980, badge: '⭐' },
  { rank: 6, name: 'Tom Walker', dept: 'Facilities', score: 1820, badge: '⭐' },
  { rank: 7, name: 'Emma Davis', dept: 'Marketing', score: 1650, badge: '⭐' },
]

const challenges = [
  { id: 'c1', title: 'Zero Waste Week', desc: 'Reduce personal waste to zero for 7 days', points: 500, icon: '♻️', active: false },
  { id: 'c2', title: 'Green Commute Month', desc: 'Use public transit or cycle every day', points: 800, icon: '🚲', active: true },
  { id: 'c3', title: 'Energy Saver Sprint', desc: 'Cut your zone\'s energy by 15% this week', points: 400, icon: '⚡', active: false },
  { id: 'c4', title: 'Water Conservation Challenge', desc: 'Report and fix 3 water waste incidents', points: 350, icon: '💧', active: false },
]

export default function BehavioralPage() {
  const [joined, setJoined] = useState<string[]>(['c2'])
  const [message, setMessage] = useState('')

  const handleJoin = (id: string, title: string) => {
    setJoined(prev => [...prev, id])
    setMessage(`🎉 You joined "${title}"! Points will be tracked automatically.`)
  }

  const handleExport = () => {
    const rows = leaderboard.map(l => `${l.rank},${l.name},${l.dept},${l.score}`).join('\n')
    downloadReport(`Sustainability Leaderboard\nRank,Name,Department,Score\n${rows}`, 'leaderboard.csv')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Stats */}
      <div className="grid-4">
        {[
          { label: 'Active Participants', value: '342', color: '#00ffcc' },
          { label: 'Challenges Running', value: '4', color: '#00c3ff' },
          { label: 'Points Awarded', value: '48,200', color: '#a855f7' },
          { label: 'Avg Score', value: '1,840', color: '#ffaa00' },
        ].map(s => (
          <div key={s.label} style={{ padding: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, textAlign: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: s.color, fontFamily: 'Orbitron, sans-serif' }}>{s.value}</div>
            <div style={{ fontSize: 11, color: '#8a8a9a', marginTop: 4 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {/* Leaderboard */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1 }}>🏆 Leaderboard</div>
            <Button label="Export" onClick={handleExport} variant="ghost" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {leaderboard.map(entry => (
              <div key={entry.rank} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 12px', borderRadius: 8,
                background: entry.rank <= 3 ? 'rgba(0,255,204,0.04)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${entry.rank <= 3 ? 'rgba(0,255,204,0.15)' : 'rgba(255,255,255,0.05)'}`,
              }}>
                <span style={{ fontSize: 18, width: 24, textAlign: 'center' }}>{entry.badge}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#d0d0d0', fontWeight: 500 }}>{entry.name}</div>
                  <div style={{ fontSize: 11, color: '#555566' }}>{entry.dept}</div>
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#00ffcc', fontFamily: 'Orbitron, sans-serif' }}>
                  {entry.score.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Challenges */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
          <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>🎯 Active Challenges</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {challenges.map(c => {
              const isJoined = joined.includes(c.id)
              return (
                <div key={c.id} style={{
                  padding: '14px', borderRadius: 10,
                  background: isJoined ? 'rgba(0,255,204,0.05)' : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isJoined ? 'rgba(0,255,204,0.2)' : 'rgba(255,255,255,0.06)'}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <span style={{ fontSize: 20 }}>{c.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#d0d0d0', marginBottom: 3 }}>{c.title}</div>
                      <div style={{ fontSize: 11, color: '#8a8a9a', marginBottom: 8 }}>{c.desc}</div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: 11, color: '#00ffcc' }}>+{c.points} pts</span>
                        {isJoined
                          ? <span style={{ fontSize: 11, color: '#00ffcc', fontWeight: 600 }}>✅ Joined</span>
                          : <Button label="Join Challenge" onClick={() => handleJoin(c.id, c.title)} variant="secondary" />
                        }
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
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
