import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on app load
    const savedUser = localStorage.getItem('curling_user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    
    // Mock authentication - in real app, this would be an API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API delay
      
      // Mock user data
      const mockUser = {
        id: 1,
        email: email,
        name: 'Иван Петров',
        role: 'coach',
        team: 'Команда "Лед"',
        avatar: '👨‍💼',
        preferences: {
          language: 'ru',
          notifications: true,
          theme: 'light'
        }
      }
      
      setUser(mockUser)
      localStorage.setItem('curling_user', JSON.stringify(mockUser))
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Ошибка входа в систему' }
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    setLoading(true)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500)) // Simulate API delay
      
      // Mock user data
      const mockUser = {
        id: Date.now(),
        email: userData.email,
        name: userData.name,
        role: 'player',
        team: userData.team || 'Новая команда',
        avatar: '👤',
        preferences: {
          language: 'ru',
          notifications: true,
          theme: 'light'
        }
      }
      
      setUser(mockUser)
      localStorage.setItem('curling_user', JSON.stringify(mockUser))
      return { success: true }
    } catch (error) {
      return { success: false, error: 'Ошибка регистрации' }
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('curling_user')
  }

  const updateProfile = (updates) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem('curling_user', JSON.stringify(updatedUser))
    }
  }

  const value = {
    user,
    login,
    register,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
