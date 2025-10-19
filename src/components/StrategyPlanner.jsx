import React, { useState, useEffect } from 'react'
import CurlingRink from './CurlingRink'

const StrategyPlanner = () => {
  const [stones, setStones] = useState([
    { id: 1, x: 200, y: 150, color: 'blue', team: 'home', selected: false },
    { id: 2, x: 300, y: 200, color: 'red', team: 'away', selected: false },
    { id: 3, x: 250, y: 180, color: 'blue', team: 'home', selected: false },
    { id: 5, x: 280, y: 160, color: 'blue', team: 'home', selected: false }
  ])

  const [selectedStone, setSelectedStone] = useState(null)
  const [isSimulating, setIsSimulating] = useState(false)

  // Mock real-time updates
  useEffect(() => {
    if (isSimulating) {
      const interval = setInterval(() => {
        setStones(prevStones => 
          prevStones.map(stone => ({
            ...stone,
            x: stone.x + (Math.random() - 0.5) * 4,
            y: stone.y + (Math.random() - 0.5) * 4
          }))
        )
      }, 2000)

      return () => clearInterval(interval)
    }
  }, [isSimulating])

  const handleStoneClick = (stoneId) => {
    setStones(prevStones =>
      prevStones.map(stone =>
        stone.id === stoneId
          ? { ...stone, selected: !stone.selected }
          : { ...stone, selected: false }
      )
    )
    setSelectedStone(stones.find(s => s.id === stoneId))
  }

  const handleAddStone = (team) => {
    const newStone = {
      id: Date.now(),
      x: 200 + Math.random() * 200,
      y: 100 + Math.random() * 200,
      color: team === 'home' ? 'blue' : 'red',
      team: team,
      selected: false
    }
    setStones(prevStones => [...prevStones, newStone])
  }

  const handleRemoveStone = (stoneId) => {
    setStones(prevStones => prevStones.filter(stone => stone.id !== stoneId))
    if (selectedStone && selectedStone.id === stoneId) {
      setSelectedStone(null)
    }
  }

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating)
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          🎯 Планировщик стратегии
        </h1>
        <p className="text-lg text-gray-600">
          Создайте и визуализируйте стратегию игры
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Управление камнями
            </h2>
            
            {/* Add Stones */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => handleAddStone('home')}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                ➕ Добавить камень (Домашняя)
              </button>
              <button
                onClick={() => handleAddStone('away')}
                className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                ➕ Добавить камень (Гостевая)
              </button>
            </div>

            {/* Simulation Controls */}
            <div className="mb-6">
              <button
                onClick={toggleSimulation}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
                  isSimulating 
                    ? 'bg-red-500 hover:bg-red-600 text-white' 
                    : 'bg-green-500 hover:bg-green-600 text-white'
                }`}
              >
                {isSimulating ? '⏹️ Остановить симуляцию' : '▶️ Запустить симуляцию'}
              </button>
            </div>

            {/* Stone List */}
            <div className="space-y-2">
              <h3 className="font-medium text-gray-700">Камни на поле:</h3>
              {stones.map((stone) => (
                <div
                  key={stone.id}
                  className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                    stone.selected ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  onClick={() => handleStoneClick(stone.id)}
                >
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-4 h-4 rounded-full ${
                        stone.color === 'blue' ? 'bg-blue-500' : 'bg-red-500'
                      }`}
                    ></div>
                    <span className="text-sm font-medium">
                      Камень {stone.id} ({stone.team === 'home' ? 'Домашняя' : 'Гостевая'})
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleRemoveStone(stone.id)
                    }}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Rink Area */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                Поле для кёрлинга
              </h2>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`}></div>
                <span>{isSimulating ? 'Симуляция активна' : 'Симуляция остановлена'}</span>
              </div>
            </div>
            
            <CurlingRink stones={stones} />
            
            {/* Strategy Tips */}
            <div className="mt-6 bg-yellow-50 rounded-lg p-4">
              <h3 className="text-lg font-medium text-gray-700 mb-2">
                💡 Советы по стратегии
              </h3>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Кликните на камень для его выбора</li>
                <li>• Используйте симуляцию для тестирования стратегий</li>
                <li>• Размещайте камни ближе к центру для защиты</li>
                <li>• Создавайте препятствия для противника</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StrategyPlanner
