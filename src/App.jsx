import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import MainLanding from './components/MainLanding'
import AuthPage from './components/auth/AuthPage'
import ProtectedRoute from './components/ProtectedRoute'
import Dashboard from './components/Dashboard'
import VideoAnalysis from './components/VideoAnalysis'
import StrategyPlanner from './components/StrategyPlanner'
import GameHistory from './components/GameHistory'
import TeamManagement from './components/TeamManagement'
import UserProfile from './components/UserProfile'
import Navigation from './components/Navigation'

function AppContent() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-curling-ice to-blue-50">
      {isAuthenticated && <Navigation />}
      <main className={isAuthenticated ? "container mx-auto px-4 py-8" : ""}>
        <Routes>
          {/* Public Routes */}
          <Route path="/landing" element={<MainLanding />} />
          <Route path="/auth" element={<AuthPage />} />
          
          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/analysis" element={
            <ProtectedRoute>
              <VideoAnalysis />
            </ProtectedRoute>
          } />
          <Route path="/strategy" element={
            <ProtectedRoute>
              <StrategyPlanner />
            </ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute>
              <GameHistory />
            </ProtectedRoute>
          } />
          <Route path="/team" element={
            <ProtectedRoute>
              <TeamManagement />
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          } />
          
          {/* Redirects */}
          <Route path="/settings" element={<Navigate to="/profile" replace />} />
          <Route path="*" element={<Navigate to={isAuthenticated ? "/" : "/landing"} replace />} />
        </Routes>
      </main>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  )
}

export default App
