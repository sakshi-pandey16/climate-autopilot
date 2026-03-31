import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import { downloadReport } from '../utils/downloadReport'

function computeOutput(energy: number, water: number) {
  const energySaved = Math.round(energy * 2.5)
  const waterSaved = Math.round(water * 15)
  const co2Reduction = Math.round(energySaved * 0.4 + waterSaved * 0.001)
  return { energySaved, waterSaved, co2Reduction }
}

export default function DigitalTwinPage() {
  const [energyLevel, setEnergyLevel] = useState(50)
  const [waterLevel, setWaterLevel] = useState(50)
  const [simRunning, setSimRunning] = useState(false)
  const [simComplete, setSimComplete] = useState(false)

  const output = computeOutput(energyLevel, waterLevel)

  const handleSimulate = () => {
    setSimRunning(true)
    setSimComplete(false)
    setTimeout(() => { setSimRunning(false); setSimComplete(true) }, 2000)
  }

  const handleExport = () => {
    downloadReport(
      `Digital Twin Simulation Results\n\nEnergy Optimization: ${energyLevel}%\nWater Optimization: ${waterLevel}%\n\nProjected Savings:\n  Energy Saved: ${output.energySaved} kWh\n  Water Saved: ${output.waterSaved} L\n  CO₂ Reduction: ${output.co2Reduction} kg`,
      'digital-twin-simulation.txt'
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Header */}
      <div style={{ padding: '14px 20px', borderRadius: 10, background: 'rgba(0,195,255,0.06)', border: '1px solid rgba(0,195,255,0.15)' }}>
        <div style={{ fontSize: 13, color: '#00c3ff', fontWeight: 600 }}>🧪 Digital Twin Simulator</div>
        <div style={{ fontSize: 12, color: '#8a8a9a', marginTop: 4 }}>Adjust sliders to simulate campus optimization scenarios in real-time.</div>
      </div>

      <div className="grid-2">
        {/* Controls */}
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24, display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1 }}>Simulation Controls</div>

          {/* Energy Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: '#d0d0d0' }}>⚡ Energy Optimization</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#00ffcc', fontFamily: 'Orbitron, sans-serif' }}>{energyLevel}%</span>
            </div>
            <input
              type="range" min={0} max={100} value={energyLevel}
              onChange={e => setEnergyLevel(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#00ffcc', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 10, color: '#555566' }}>0% (No optimization)</span>
              <span style={{ fontSize: 10, color: '#555566' }}>100% (Max)</span>
            </div>
          </div>

          {/* Water Slider */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: '#d0d0d0' }}>💧 Water Optimization</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#00c3ff', fontFamily: 'Orbitron, sans-serif' }}>{waterLevel}%</span>
            </div>
            <input
              type="range" min={0} max={100} value={waterLevel}
              onChange={e => setWaterLevel(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#00c3ff', cursor: 'pointer' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 10, color: '#555566' }}>0% (No optimization)</span>
              <span style={{ fontSize: 10, color: '#555566' }}>100% (Max)</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <Button label={simRunning ? '⏳ Running...' : '▶ Run Simulation'} onClick={handleSimulate} disabled={simRunning} />
            <Button label="📥 Export Results" onClick={handleExport} variant="secondary" />
          </div>
        </div>

        {/* Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card title="Projected Energy Saved" value={output.energySaved} unit="kWh" accent="green" />
          <Card title="Projected Water Saved" value={output.waterSaved} unit="L" accent="blue" />
          <Card title="CO₂ Reduction" value={output.co2Reduction} unit="kg" accent="purple" />
        </div>
      </div>

      {simComplete && (
        <div style={{ padding: '16px 20px', background: 'rgba(0,255,204,0.06)', border: '1px solid rgba(0,255,204,0.2)', borderRadius: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#00ffcc', marginBottom: 6 }}>✅ Simulation Complete</div>
          <div style={{ fontSize: 12, color: '#8a8a9a' }}>
            At {energyLevel}% energy and {waterLevel}% water optimization, the campus would save{' '}
            <span style={{ color: '#00ffcc' }}>{output.energySaved} kWh</span>,{' '}
            <span style={{ color: '#00c3ff' }}>{output.waterSaved} L of water</span>, and reduce CO₂ by{' '}
            <span style={{ color: '#a855f7' }}>{output.co2Reduction} kg</span> per day.
          </div>
        </div>
      )}

      {/* Scenario presets */}
      <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 12, padding: 24 }}>
        <div style={{ fontSize: 12, color: '#8a8a9a', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>Quick Scenarios</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { label: 'Weekend Mode', e: 20, w: 30 },
            { label: 'Peak Day', e: 80, w: 70 },
            { label: 'Full Autopilot', e: 95, w: 90 },
            { label: 'Emergency Save', e: 100, w: 100 },
          ].map(s => (
            <button
              key={s.label}
              onClick={() => { setEnergyLevel(s.e); setWaterLevel(s.w); setSimComplete(false) }}
              style={{
                padding: '8px 16px', background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8,
                color: '#d0d0d0', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0,255,204,0.3)'}
              onMouseLeave={e => (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.1)'}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
