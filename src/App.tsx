import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import MainLayout from './layouts/MainLayout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import EnergyPage from './pages/EnergyPage'
import WaterPage from './pages/WaterPage'
import WastePage from './pages/WastePage'
import DigitalTwinPage from './pages/DigitalTwinPage'
import BehavioralPage from './pages/BehavioralPage'
import AnalyticsPage from './pages/AnalyticsPage'
import ImpactPage from './pages/ImpactPage'
import AIDecisionPage from './pages/AIDecisionPage'
import ChatbotPage from './pages/ChatbotPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useApp()
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/energy" element={<EnergyPage />} />
        <Route path="/water" element={<WaterPage />} />
        <Route path="/waste" element={<WastePage />} />
        <Route path="/digital-twin" element={<DigitalTwinPage />} />
        <Route path="/behavioral" element={<BehavioralPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/ai-decisions" element={<AIDecisionPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  )
}
