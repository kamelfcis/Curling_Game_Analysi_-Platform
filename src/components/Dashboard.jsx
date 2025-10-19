import React from 'react'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const mockStats = {
    totalGames: 24,
    totalShots: 312,
    averageAccuracy: 68.5,
    recentGames: [
      { id: 1, date: '2024-01-15', teams: 'Команда А vs Команда Б', result: 'Победа', accuracy: 72 },
      { id: 2, date: '2024-01-12', teams: 'Команда В vs Команда Г', result: 'Поражение', accuracy: 65 },
      { id: 3, date: '2024-01-10', teams: 'Команда Д vs Команда Е', result: 'Победа', accuracy: 71 }
    ],
    topPlayers: [
      { name: 'Иван Петров', position: 'Скип', games: 12, accuracy: 75 },
      { name: 'Мария Сидорова', position: 'Третий', games: 10, accuracy: 73 },
      { name: 'Алексей Козлов', position: 'Второй', games: 8, accuracy: 70 }
    ]
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          🏠 Главная панель
        </h1>
        <p className="text-lg text-gray-600">
          Обзор статистики и последних игр
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {mockStats.totalGames}
          </div>
          <div className="text-gray-600">Всего игр</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {mockStats.totalShots}
          </div>
          <div className="text-gray-600">Всего бросков</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {mockStats.averageAccuracy}%
          </div>
          <div className="text-gray-600">Средняя точность</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Games */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            📊 Последние игры
          </h2>
          <div className="space-y-3">
            {mockStats.recentGames.map((game) => (
              <div key={game.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium text-gray-700">{game.teams}</div>
                  <div className="text-sm text-gray-500">{game.date}</div>
                </div>
                <div className="text-right">
                  <div className={`font-medium ${
                    game.result === 'Победа' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {game.result}
                  </div>
                  <div className="text-sm text-gray-500">{game.accuracy}% точность</div>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/history"
            className="block mt-4 text-center text-blue-600 hover:text-blue-800 font-medium"
          >
            Показать все игры →
          </Link>
        </div>

        {/* Top Players */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            🏆 Лучшие игроки
          </h2>
          <div className="space-y-3">
            {mockStats.topPlayers.map((player, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-gray-700">{player.name}</div>
                    <div className="text-sm text-gray-500">{player.position}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-700">{player.accuracy}%</div>
                  <div className="text-sm text-gray-500">{player.games} игр</div>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/team"
            className="block mt-4 text-center text-blue-600 hover:text-blue-800 font-medium"
          >
            Управление командой →
          </Link>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          ⚡ Быстрые действия
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to="/"
            className="bg-blue-500 hover:bg-blue-600 text-white py-4 px-6 rounded-lg text-center font-medium transition-colors"
          >
            🎥 Новый анализ видео
          </Link>
          <Link
            to="/strategy"
            className="bg-green-500 hover:bg-green-600 text-white py-4 px-6 rounded-lg text-center font-medium transition-colors"
          >
            🎯 Планировать стратегию
          </Link>
          <Link
            to="/history"
            className="bg-purple-500 hover:bg-purple-600 text-white py-4 px-6 rounded-lg text-center font-medium transition-colors"
          >
            📚 История игр
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
