import React, { createContext, useContext, useState, useCallback } from 'react'

export interface AIRecommendation {
  id: string
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  category: 'energy' | 'water' | 'waste' | 'behavioral'
  targetRoute: string
  applied: boolean
}

interface AppState {
  isAuthenticated: boolean
  energyUsage: number
  waterUsage: number
  co2Saved: number
  wasteRecycled: number
  aiStatus: 'active' | 'idle' | 'optimizing'
  lastAIAction: string
  aiEnabled: boolean
  recommendations: AIRecommendation[]
  setAuthenticated: (val: boolean) => void
  optimizeEnergy: () => void
  optimizeWater: () => void
  applyRecommendation: (id: string, targetRoute: string) => void
  toggleAI: () => void
}

const defaultRecs: AIRecommendation[] = [
  { id: 'r1', title: 'Reduce HVAC Load During Peak Hours', description: 'Shift HVAC operations to off-peak hours to reduce energy consumption by up to 18%.', impact: 'high', category: 'energy', targetRoute: '/energy', applied: false },
  { id: 'r2', title: 'Enable Smart Irrigation Scheduling', description: 'Use weather-based irrigation scheduling to cut water usage by 25%.', impact: 'high', category: 'water', targetRoute: '/water', applied: false },
  { id: 'r3', title: 'Increase Organic Waste Separation', description: 'Adding organic bins to cafeteria zones can boost recycling rate by 15%.', impact: 'medium', category: 'waste', targetRoute: '/waste', applied: false },
  { id: 'r4', title: 'Launch Green Commute Challenge', description: 'Incentivize cycling and public transit to reduce campus carbon footprint.', impact: 'medium', category: 'behavioral', targetRoute: '/behavioral', applied: false },
  { id: 'r5', title: 'Optimize LED Lighting Schedules', description: 'Auto-dim lights in unoccupied zones to save 12% on lighting energy.', impact: 'low', category: 'energy', targetRoute: '/energy', applied: false },
  { id: 'r6', title: 'Fix Detected Pipe Leak – Zone B', description: 'Sensor data indicates a micro-leak in Zone B. Repair could save 800L/day.', impact: 'high', category: 'water', targetRoute: '/water', applied: false },
]

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [energyUsage, setEnergyUsage] = useState(4820)
  const [waterUsage, setWaterUsage] = useState(12400)
  const [co2Saved, setCo2Saved] = useState(1240)
  const [wasteRecycled, setWasteRecycled] = useState(67)
  const [aiStatus, setAiStatus] = useState<'active' | 'idle' | 'optimizing'>('active')
  const [lastAIAction, setLastAIAction] = useState('Monitoring all systems')
  const [aiEnabled, setAiEnabled] = useState(true)
  const [recommendations, setRecommendations] = useState<AIRecommendation[]>(defaultRecs)

  const setAuthenticated = useCallback((val: boolean) => setIsAuthenticated(val), [])

  const optimizeEnergy = useCallback(() => {
    setAiStatus('optimizing')
    setLastAIAction('Optimizing energy load...')
    setTimeout(() => {
      setEnergyUsage((prev: number) => {
        const reduction = prev * (0.10 + Math.random() * 0.10)
        const next = Math.round(prev - reduction)
        setCo2Saved((c: number) => Math.round(c + reduction * 0.4))
        return next
      })
      setAiStatus('active')
      setLastAIAction('Energy load optimized')
    }, 1500)
  }, [])

  const optimizeWater = useCallback(() => {
    setAiStatus('optimizing')
    setLastAIAction('Optimizing water usage...')
    setTimeout(() => {
      setWaterUsage((prev: number) => Math.round(prev * (0.85 + Math.random() * 0.05)))
      setAiStatus('active')
      setLastAIAction('Water usage optimized')
    }, 1500)
  }, [])

  const applyRecommendation = useCallback((id: string, targetRoute: string) => {
    setRecommendations((prev: AIRecommendation[]) =>
      prev.map((r: AIRecommendation) => r.id === id ? { ...r, applied: true } : r)
    )
    setLastAIAction(`Applied: ${defaultRecs.find((r: AIRecommendation) => r.id === id)?.title ?? 'recommendation'}`)
    void targetRoute
  }, [])

  const toggleAI = useCallback(() => {
    setAiEnabled((prev: boolean) => {
      const next = !prev
      setAiStatus(next ? 'active' : 'idle')
      setLastAIAction(next ? 'AI Autopilot enabled' : 'AI Autopilot paused')
      return next
    })
  }, [])

  return (
    <AppContext.Provider value={{
      isAuthenticated, energyUsage, waterUsage, co2Saved, wasteRecycled,
      aiStatus, lastAIAction, aiEnabled, recommendations,
      setAuthenticated, optimizeEnergy, optimizeWater,
      applyRecommendation, toggleAI,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
