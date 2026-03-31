import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TopNavbar from '../components/TopNavbar'
import AIControlPanel from '../components/AIControlPanel'
import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Command Center',
  '/energy': 'Energy Management',
  '/water': 'Water Management',
  '/waste': 'Waste Management',
  '/digital-twin': 'Digital Twin Simulator',
  '/behavioral': 'Behavioral Analytics',
  '/analytics': 'Analytics & Insights',
  '/impact': 'Environmental Impact',
  '/ai-decisions': 'AI Decision Engine',
  '/chatbot': 'AI Assistant',
}

export default function MainLayout() {
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'Climate Autopilot'

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <TopNavbar pageTitle={title} />
        <div className="page-body fade-in">
          <Outlet />
        </div>
      </div>
      <AIControlPanel />
    </div>
  )
}
