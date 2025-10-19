import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Navigation = () => {
  const location = useLocation()
  const { user, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-curling-blue">
              🥌 Анализ игры в кёрлинг
            </h1>
            <div className="flex space-x-4">
              <Link
                to="/"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === '/'
                    ? 'bg-curling-blue text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🏠 Главная
              </Link>
              <Link
                to="/analysis"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === '/analysis'
                    ? 'bg-curling-blue text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🎥 Анализ видео
              </Link>
              <Link
                to="/strategy"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === '/strategy'
                    ? 'bg-curling-blue text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                🎯 Планировщик стратегии
              </Link>
              <Link
                to="/history"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === '/history'
                    ? 'bg-curling-blue text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                📚 История игр
              </Link>
              <Link
                to="/team"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  location.pathname === '/team'
                    ? 'bg-curling-blue text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                👥 Команда
              </Link>
            </div>
          </div>
          
          {/* User Menu */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                <span className="text-2xl">{user.avatar}</span>
                <div className="text-left">
                  <div className="font-medium">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.team}</div>
                </div>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-200">
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                    <div className="text-sm text-gray-500">{user.role}</div>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowUserMenu(false)}
                  >
                    👤 Профиль
                  </Link>
                  <Link
                    to="/settings"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                    onClick={() => setShowUserMenu(false)}
                  >
                    ⚙️ Настройки
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    🚪 Выйти
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navigation
