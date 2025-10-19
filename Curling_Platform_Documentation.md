# Curling Game Analysis Platform - Technical Documentation
# منصة تحليل لعبة الكيرلينغ - الوثائق التقنية
# Платформа анализа игры в кёрлинг - Техническая документация

---

## Table of Contents / جدول المحتويات / Содержание

1. [Project Overview / نظرة عامة على المشروع / Обзор проекта](#project-overview)
2. [Technology Stack / المكدس التقني / Технологический стек](#technology-stack)
3. [Project Structure / هيكل المشروع / Структура проекта](#project-structure)
4. [Implementation Details / تفاصيل التنفيذ / Детали реализации](#implementation-details)
5. [File-by-File Analysis / تحليل ملف بملف / Анализ файл за файлом](#file-by-file-analysis)
6. [Features Implementation / تنفيذ الميزات / Реализация функций](#features-implementation)
7. [Responsive Design / التصميم المتجاوب / Адаптивный дизайн](#responsive-design)
8. [Authentication System / نظام المصادقة / Система аутентификации](#authentication-system)
9. [3D Background Implementation / تنفيذ الخلفية ثلاثية الأبعاد / Реализация 3D фона](#3d-background-implementation)
10. [Carousel Implementation / تنفيذ الكاروسيل / Реализация карусели](#carousel-implementation)

---

## Project Overview / نظرة عامة على المشروع / Обзор проекта

### English
The Curling Game Analysis Platform is a modern web application built with React that provides comprehensive analysis tools for curling games. The platform features video upload and analysis, real-time statistics, strategy planning, and team management capabilities.

### العربية
منصة تحليل لعبة الكيرلينغ هي تطبيق ويب حديث مبني باستخدام React يوفر أدوات تحليل شاملة لألعاب الكيرلينغ. تتميز المنصة برفع وتحليل الفيديو، والإحصائيات في الوقت الفعلي، وتخطيط الاستراتيجية، وإدارة الفريق.

### Русский
Платформа анализа игры в кёрлинг — это современное веб-приложение, построенное на React, которое предоставляет комплексные инструменты анализа для игр в кёрлинг. Платформа включает загрузку и анализ видео, статистику в реальном времени, планирование стратегии и управление командой.

---

## Technology Stack / المكدس التقني / Технологический стек

### Frontend Technologies / تقنيات الواجهة الأمامية / Технологии фронтенда

| Technology / التقنية / Технология | Version / الإصدار / Версия | Purpose / الغرض / Назначение |
|-----------------------------------|---------------------------|------------------------------|
| React | 18.2.0 | UI Framework / إطار عمل الواجهة / Фреймворк UI |
| Vite | 5.0.8 | Build Tool / أداة البناء / Инструмент сборки |
| React Router DOM | 6.8.1 | Routing / التوجيه / Маршрутизация |
| Tailwind CSS | 3.4.0 | Styling / التصميم / Стилизация |
| Framer Motion | 12.23.24 | Animations / الرسوم المتحركة / Анимации |
| Swiper.js | 12.0.2 | Carousels / الكاروسيل / Карусели |
| Three.js | 0.160.0 | 3D Graphics / الرسوم ثلاثية الأبعاد / 3D графика |
| @react-three/fiber | 8.15.19 | React Three.js Integration / تكامل React Three.js / Интеграция React Three.js |
| Lucide React | 0.546.0 | Icons / الأيقونات / Иконки |

---

## Project Structure / هيكل المشروع / Структура проекта

```
curling-game-analysis-platform/
├── public/
│   └── vite.svg
├── src/
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── AnalysisResults.jsx
│   │   ├── Carousel.jsx
│   │   ├── Dashboard.jsx
│   │   ├── FallbackBackground.jsx
│   │   ├── GameHistory.jsx
│   │   ├── MainLanding.jsx
│   │   ├── Navigation.jsx
│   │   ├── ProtectedRoute.jsx
│   │   ├── Sidebar.jsx
│   │   ├── StrategyPlanner.jsx
│   │   ├── TeamManagement.jsx
│   │   ├── ThreeBackground.jsx
│   │   ├── UserProfile.jsx
│   │   └── VideoAnalysis.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx
│   ├── api/
│   │   └── mockApi.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── index.html
```

---

## Implementation Details / تفاصيل التنفيذ / Детали реализации

### 1. Project Initialization / تهيئة المشروع / Инициализация проекта

#### package.json Configuration / تكوين package.json / Конфигурация package.json

```json
{
  "name": "curling-game-analysis-platform",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.1",
    "framer-motion": "^12.23.24",
    "lucide-react": "^0.546.0",
    "swiper": "^12.0.2",
    "three": "^0.160.0",
    "@react-three/fiber": "^8.15.19"
  }
}
```

**Arabic Explanation / الشرح بالعربية:**
- `"type": "module"`: يسمح باستخدام ES modules في المشروع
- `dependencies`: يحتوي على جميع المكتبات المطلوبة للمشروع
- `scripts`: أوامر npm لتشغيل وتطوير المشروع

**Russian Explanation / Объяснение на русском:**
- `"type": "module"`: Позволяет использовать ES модули в проекте
- `dependencies`: Содержит все необходимые библиотеки для проекта
- `scripts`: npm команды для запуска и разработки проекта

---

## File-by-File Analysis / تحليل ملف بملف / Анализ файл за файлом

### 1. Main Entry Point / نقطة الدخول الرئيسية / Главная точка входа

#### src/main.jsx

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**Arabic Explanation / الشرح بالعربية:**
هذا الملف هو نقطة الدخول الرئيسية للتطبيق. يقوم بإنشاء جذر React وتشغيل مكون App الرئيسي.

**Russian Explanation / Объяснение на русском:**
Этот файл является главной точкой входа приложения. Он создает корень React и запускает основной компонент App.

### 2. Main Application Component / المكون الرئيسي للتطبيق / Главный компонент приложения

#### src/App.jsx

```jsx
import React, { Suspense } from 'react'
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
import Sidebar from './components/Sidebar'
import ThreeBackground from './components/ThreeBackground'
import FallbackBackground from './components/FallbackBackground'

function AppContent() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Suspense fallback={<FallbackBackground />}>
        <ThreeBackground />
      </Suspense>
      
      {isAuthenticated && <Sidebar />}
      
      <main className={`
        transition-all duration-300 ease-in-out
        ${isAuthenticated 
          ? 'lg:ml-80 lg:pl-6 lg:pr-6 pt-6 pb-6' 
          : 'px-4 py-8'
        }
      `}>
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
```

**Arabic Explanation / الشرح بالعربية:**
- `AuthProvider`: يوفر سياق المصادقة للتطبيق
- `Suspense`: يسمح بعرض مكون احتياطي أثناء تحميل Three.js
- `Routes`: يحدد مسارات التطبيق المختلفة
- `ProtectedRoute`: يحمي المسارات التي تتطلب مصادقة

**Russian Explanation / Объяснение на русском:**
- `AuthProvider`: Предоставляет контекст аутентификации для приложения
- `Suspense`: Позволяет показывать резервный компонент во время загрузки Three.js
- `Routes`: Определяет различные маршруты приложения
- `ProtectedRoute`: Защищает маршруты, требующие аутентификации

---

## Features Implementation / تنفيذ الميزات / Реализация функций

### 1. Authentication System / نظام المصادقة / Система аутентификации

#### src/contexts/AuthContext.jsx

```jsx
import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  return useContext(AuthContext)
}

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate checking for a token or user in localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
      setIsAuthenticated(true)
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    setLoading(true)
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'test@example.com' && password === 'password') {
          const mockUser = {
            id: '1',
            name: 'Тестовый Пользователь',
            email: 'test@example.com',
            role: 'Игрок',
            team: 'Команда А',
            avatar: '🥌'
          }
          setUser(mockUser)
          setIsAuthenticated(true)
          localStorage.setItem('user', JSON.stringify(mockUser))
          setLoading(false)
          resolve({ success: true, user: mockUser })
        } else {
          setLoading(false)
          reject({ success: false, message: 'Неверный email или пароль' })
        }
      }, 1000)
    })
  }

  const register = async (name, email, password, role, team) => {
    setLoading(true)
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: Date.now().toString(),
          name,
          email,
          role,
          team,
          avatar: '🥌'
        }
        setUser(mockUser)
        setIsAuthenticated(true)
        localStorage.setItem('user', JSON.stringify(mockUser))
        setLoading(false)
        resolve({ success: true, user: mockUser })
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    setIsAuthenticated(false)
    localStorage.removeItem('user')
  }

  const value = {
    isAuthenticated,
    user,
    login,
    register,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
```

**Arabic Explanation / الشرح بالعربية:**
- `createContext`: ينشئ سياق React للمصادقة
- `useAuth`: خطاف مخصص للوصول إلى سياق المصادقة
- `login`: دالة تسجيل الدخول مع محاكاة API
- `register`: دالة التسجيل مع إنشاء مستخدم جديد
- `logout`: دالة تسجيل الخروج

**Russian Explanation / Объяснение на русском:**
- `createContext`: Создает React контекст для аутентификации
- `useAuth`: Пользовательский хук для доступа к контексту аутентификации
- `login`: Функция входа с имитацией API
- `register`: Функция регистрации с созданием нового пользователя
- `logout`: Функция выхода

### 2. Responsive Sidebar / الشريط الجانبي المتجاوب / Адаптивная боковая панель

#### src/components/Sidebar.jsx

```jsx
import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, 
  X, 
  Home, 
  Video, 
  Target, 
  History, 
  Users, 
  User, 
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const location = useLocation()
  const { user, logout } = useAuth()

  const navigationItems = [
    { name: 'Главная', href: '/', icon: Home },
    { name: 'Анализ видео', href: '/analysis', icon: Video },
    { name: 'Стратегия', href: '/strategy', icon: Target },
    { name: 'История игр', href: '/history', icon: History },
    { name: 'Команда', href: '/team', icon: Users },
  ]

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    setIsMobileOpen(false)
  }

  const sidebarVariants = {
    open: { width: isCollapsed ? 80 : 320 },
    closed: { width: 80 }
  }

  const contentVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: -20 }
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 text-white"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        animate={isMobileOpen ? "open" : isCollapsed ? "closed" : "open"}
        className={`
          fixed top-0 left-0 h-full bg-white/10 backdrop-blur-lg border-r border-white/20 z-50
          ${isMobileOpen ? 'block' : 'hidden lg:block'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/20">
            <AnimatePresence>
              {(!isCollapsed || isMobileOpen) && (
                <motion.div
                  variants={contentVariants}
                  initial="closed"
                  animate="open"
                  exit="closed"
                  className="flex items-center space-x-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">🥌</span>
                  </div>
                  <h1 className="text-white font-bold text-lg">Кёрлинг Анализ</h1>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* Desktop Collapse Button */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {isCollapsed ? <ChevronRight size={20} className="text-white" /> : <ChevronLeft size={20} className="text-white" />}
            </button>

            {/* Mobile Close Button */}
            <button
              onClick={() => setIsMobileOpen(false)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <X size={20} className="text-white" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const isActive = location.pathname === item.href
              const Icon = item.icon
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30' 
                      : 'hover:bg-white/10'
                    }
                  `}
                >
                  <Icon size={20} className={`${isActive ? 'text-blue-400' : 'text-white/70 group-hover:text-white'}`} />
                  <AnimatePresence>
                    {(!isCollapsed || isMobileOpen) && (
                      <motion.span
                        variants={contentVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className={`font-medium ${isActive ? 'text-blue-400' : 'text-white/90 group-hover:text-white'}`}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              )
            })}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-white/20">
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">{user?.avatar || '🥌'}</span>
                </div>
                <AnimatePresence>
                  {(!isCollapsed || isMobileOpen) && (
                    <motion.div
                      variants={contentVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                      className="flex-1 text-left"
                    >
                      <div className="text-white font-medium text-sm">{user?.name || 'Пользователь'}</div>
                      <div className="text-white/60 text-xs">{user?.team || 'Команда'}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
                <AnimatePresence>
                  {(!isCollapsed || isMobileOpen) && (
                    <motion.div
                      variants={contentVariants}
                      initial="closed"
                      animate="open"
                      exit="closed"
                    >
                      <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {/* User Dropdown */}
              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-full left-0 right-0 mb-2 bg-white/10 backdrop-blur-lg rounded-lg border border-white/20 py-2"
                  >
                    <Link
                      to="/profile"
                      onClick={() => {
                        setShowUserMenu(false)
                        setIsMobileOpen(false)
                      }}
                      className="flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors"
                    >
                      <User size={16} />
                      <span>Профиль</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-3 px-4 py-2 text-white hover:bg-white/10 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Выйти</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  )
}

export default Sidebar
```

**Arabic Explanation / الشرح بالعربية:**
- `motion.aside`: مكون متحرك للشريط الجانبي
- `AnimatePresence`: يسمح بالرسوم المتحركة عند إضافة/إزالة العناصر
- `useState`: لإدارة حالة الشريط الجانبي
- `navigationItems`: مصفوفة تحتوي على عناصر التنقل

**Russian Explanation / Объяснение на русском:**
- `motion.aside`: Анимированный компонент боковой панели
- `AnimatePresence`: Позволяет анимации при добавлении/удалении элементов
- `useState`: Для управления состоянием боковой панели
- `navigationItems`: Массив, содержащий элементы навигации

### 3. 3D Background Implementation / تنفيذ الخلفية ثلاثية الأبعاد / Реализация 3D фона

#### src/components/ThreeBackground.jsx

```jsx
import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function FloatingParticles({ count = 300 }) {
  const meshRef = useRef()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    
    return positions
  }, [count])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.05
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.075
    }
  })

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#3b82f6"
        size={0.03}
        sizeAttenuation={true}
        transparent
        opacity={0.6}
      />
    </points>
  )
}

function CurlingStone() {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
      <meshStandardMaterial 
        color="#1e40af" 
        metalness={0.8} 
        roughness={0.2}
        emissive="#1e40af"
        emissiveIntensity={0.1}
      />
    </mesh>
  )
}

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 75 }}
        style={{ background: 'transparent' }}
        dpr={[1, 1.5]}
        performance={{ min: 0.5 }}
        gl={{ antialias: false }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        <FloatingParticles count={300} />
        <CurlingStone />
      </Canvas>
    </div>
  )
}

export default ThreeBackground
```

**Arabic Explanation / الشرح بالعربية:**
- `Canvas`: مكون Three.js الرئيسي
- `useFrame`: خطاف لإنشاء الرسوم المتحركة
- `FloatingParticles`: جسيمات متحركة ثلاثية الأبعاد
- `CurlingStone`: حجر كيرلينغ ثلاثي الأبعاد

**Russian Explanation / Объяснение на русском:**
- `Canvas`: Основной компонент Three.js
- `useFrame`: Хук для создания анимаций
- `FloatingParticles`: Анимированные 3D частицы
- `CurlingStone`: 3D камень для кёрлинга

### 4. Carousel Implementation / تنفيذ الكاروسيل / Реализация карусели

#### src/components/Carousel.jsx

```jsx
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

export const StatsCarousel = ({ stats }) => {
  const statsData = [
    {
      title: 'Всего игр',
      value: stats.totalGames,
      icon: '🏆',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Побед',
      value: stats.wins,
      icon: '🎯',
      color: 'from-green-500 to-emerald-500'
    },
    {
      title: 'Точность бросков',
      value: `${stats.accuracy}%`,
      icon: '🎪',
      color: 'from-purple-500 to-pink-500'
    },
    {
      title: 'Средний счет',
      value: stats.averageScore,
      icon: '📊',
      color: 'from-orange-500 to-red-500'
    }
  ]

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        spaceBetween={30}
        slidesPerView={1}
        navigation={{
          nextEl: '.stats-swiper-button-next',
          prevEl: '.stats-swiper-button-prev',
        }}
        pagination={{
          clickable: true,
          el: '.stats-swiper-pagination',
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        effect="fade"
        fadeEffect={{
          crossFade: true
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
        className="stats-swiper"
      >
        {statsData.map((stat, index) => (
          <SwiperSlide key={index}>
            <div className={`
              bg-gradient-to-br ${stat.color} rounded-2xl p-6 text-white
              transform hover:scale-105 transition-transform duration-300
            `}>
              <div className="flex items-center justify-between mb-4">
                <div className="text-4xl">{stat.icon}</div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-white/80 text-sm">{stat.title}</div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="stats-swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10"></div>
      <div className="stats-swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10"></div>
      
      {/* Custom Pagination */}
      <div className="stats-swiper-pagination flex justify-center mt-6"></div>
    </div>
  )
}

export const FeaturesCarousel = () => {
  const features = [
    {
      title: 'Анализ видео в реальном времени',
      description: 'Автоматический анализ техники бросков и стратегии игры',
      icon: '🎥',
      color: 'from-blue-500 to-purple-500'
    },
    {
      title: 'Статистика и отчеты',
      description: 'Подробная статистика игр и персонализированные отчеты',
      icon: '📈',
      color: 'from-green-500 to-teal-500'
    },
    {
      title: 'Планировщик стратегии',
      description: 'Создание и анализ стратегий для различных ситуаций',
      icon: '🎯',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Управление командой',
      description: 'Координация игроков и отслеживание прогресса',
      icon: '👥',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <div className="relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation={{
          nextEl: '.features-swiper-button-next',
          prevEl: '.features-swiper-button-prev',
        }}
        pagination={{
          clickable: true,
          el: '.features-swiper-pagination',
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          640: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        className="features-swiper"
      >
        {features.map((feature, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
              <div className="text-center">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-white/80 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <div className="features-swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10"></div>
      <div className="features-swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10"></div>
      
      {/* Custom Pagination */}
      <div className="features-swiper-pagination flex justify-center mt-6"></div>
    </div>
  )
}
```

**Arabic Explanation / الشرح بالعربية:**
- `Swiper`: مكون الكاروسيل الرئيسي
- `SwiperSlide`: شريحة فردية في الكاروسيل
- `modules`: وحدات Swiper المطلوبة (التنقل، الترقيم، التشغيل التلقائي)
- `breakpoints`: نقاط التوقف للتصميم المتجاوب

**Russian Explanation / Объяснение на русском:**
- `Swiper`: Основной компонент карусели
- `SwiperSlide`: Отдельный слайд в карусели
- `modules`: Необходимые модули Swiper (навигация, пагинация, автопрокрутка)
- `breakpoints`: Точки останова для адаптивного дизайна

---

## Responsive Design / التصميم المتجاوب / Адаптивный дизайн

### CSS Configuration / تكوين CSS / Конфигурация CSS

#### tailwind.config.js

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'curling-blue': '#1e40af',
        'curling-light-blue': '#3b82f6',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
```

#### src/index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Swiper Custom Styles */
.stats-swiper .swiper-button-next,
.stats-swiper .swiper-button-prev {
  color: white !important;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  backdrop-filter: blur(10px);
}

.stats-swiper .swiper-button-next:after,
.stats-swiper .swiper-button-prev:after {
  font-size: 18px;
}

.stats-swiper .swiper-pagination-bullet {
  background: rgba(255, 255, 255, 0.5);
  opacity: 1;
}

.stats-swiper .swiper-pagination-bullet-active {
  background: white;
}

/* Features Swiper Styles */
.features-swiper .swiper-button-next,
.features-swiper .swiper-button-prev {
  color: white !important;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 44px;
  height: 44px;
  backdrop-filter: blur(10px);
}

.features-swiper .swiper-button-next:after,
.features-swiper .swiper-button-prev:after {
  font-size: 18px;
}

.features-swiper .swiper-pagination-bullet {
  background: rgba(255, 255, 255, 0.5);
  opacity: 1;
}

.features-swiper .swiper-pagination-bullet-active {
  background: white;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}

/* Glass morphism effect */
.glass {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Gradient text */
.gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

**Arabic Explanation / الشرح بالعربية:**
- `@tailwind`: استيراد أنماط Tailwind CSS
- `Swiper Custom Styles`: تخصيص أنماط الكاروسيل
- `Custom Scrollbar`: تخصيص شريط التمرير
- `Glass morphism`: تأثير الزجاج المعتم

**Russian Explanation / Объяснение на русском:**
- `@tailwind`: Импорт стилей Tailwind CSS
- `Swiper Custom Styles`: Кастомизация стилей карусели
- `Custom Scrollbar`: Кастомизация полосы прокрутки
- `Glass morphism`: Эффект матового стекла

---

## Mock API Implementation / تنفيذ API وهمي / Реализация Mock API

#### src/api/mockApi.js

```javascript
// Mock API for video analysis
export const analyzeVideo = async (videoFile) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockAnalysisData = {
        success: true,
        data: {
          stats: {
            totalShots: 16,
            successful: 12,
            accuracy: 75
          },
          timeline: [
            {
              id: 1,
              shot: 'Первый бросок',
              result: 'Успешный',
              time: '00:15'
            },
            {
              id: 2,
              shot: 'Второй бросок',
              result: 'Неудачный',
              time: '00:45'
            }
          ],
          stones: [
            { id: 1, x: 0.2, y: 0.3, color: 'red', team: 'A' },
            { id: 2, x: 0.5, y: 0.7, color: 'blue', team: 'B' }
          ],
          insights: 'Анализ показывает хорошую технику бросков, но есть возможности для улучшения точности в сложных ситуациях.',
          recentUpdates: [
            {
              time: '12:34:56',
              message: 'Обновлена позиция камня #1'
            }
          ]
        }
      }
      resolve(mockAnalysisData)
    }, 2000)
  })
}

// Mock real-time updates
export const startRealTimeUpdates = (callback) => {
  const interval = setInterval(() => {
    const update = {
      stones: [
        { id: 1, x: Math.random(), y: Math.random(), color: 'red', team: 'A' },
        { id: 2, x: Math.random(), y: Math.random(), color: 'blue', team: 'B' }
      ],
      newEvents: [
        {
          id: Date.now(),
          shot: 'Обновленный бросок',
          result: Math.random() > 0.5 ? 'Успешный' : 'Неудачный',
          time: new Date().toLocaleTimeString()
        }
      ],
      recentUpdates: [
        {
          time: new Date().toLocaleTimeString(),
          message: `Обновление ${Math.floor(Math.random() * 100)}`
        }
      ]
    }
    callback(update)
  }, 3000)

  return () => clearInterval(interval)
}
```

**Arabic Explanation / الشرح بالعربية:**
- `analyzeVideo`: دالة محاكاة لتحليل الفيديو
- `startRealTimeUpdates`: دالة لتحديثات الوقت الفعلي
- `mockAnalysisData`: بيانات تحليل وهمية
- `setTimeout`: محاكاة تأخير الشبكة

**Russian Explanation / Объяснение на русском:**
- `analyzeVideo`: Функция имитации анализа видео
- `startRealTimeUpdates`: Функция для обновлений в реальном времени
- `mockAnalysisData`: Имитационные данные анализа
- `setTimeout`: Имитация сетевой задержки

---

## Conclusion / الخلاصة / Заключение

### English
This documentation provides a comprehensive overview of the Curling Game Analysis Platform implementation. The platform successfully combines modern web technologies to create a responsive, interactive, and visually appealing application for curling game analysis.

### العربية
توفر هذه الوثائق نظرة شاملة على تنفيذ منصة تحليل لعبة الكيرلينغ. تجمع المنصة بنجاح بين تقنيات الويب الحديثة لإنشاء تطبيق متجاوب وتفاعلي وجذاب بصرياً لتحليل ألعاب الكيرلينغ.

### Русский
Эта документация предоставляет всесторонний обзор реализации платформы анализа игры в кёрлинг. Платформа успешно сочетает современные веб-технологии для создания адаптивного, интерактивного и визуально привлекательного приложения для анализа игр в кёрлинг.

---

## Key Features Implemented / الميزات الرئيسية المنجزة / Реализованные ключевые функции

1. **Responsive Design** / **التصميم المتجاوب** / **Адаптивный дизайн**
2. **Authentication System** / **نظام المصادقة** / **Система аутентификации**
3. **3D Background** / **الخلفية ثلاثية الأبعاد** / **3D фон**
4. **Interactive Carousels** / **الكاروسيل التفاعلي** / **Интерактивные карусели**
5. **Video Analysis** / **تحليل الفيديو** / **Анализ видео**
6. **Real-time Updates** / **التحديثات الفورية** / **Обновления в реальном времени**
7. **Modern UI/UX** / **واجهة مستخدم حديثة** / **Современный UI/UX**

---

*This documentation was created for the Curling Game Analysis Platform project.*
*تم إنشاء هذه الوثائق لمشروع منصة تحليل لعبة الكيرلينغ.*
*Эта документация была создана для проекта платформы анализа игры в кёрлинг.*
