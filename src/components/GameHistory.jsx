import React, { useState } from 'react'

const GameHistory = () => {
  const [games] = useState([
    {
      id: 1,
      date: '2024-01-15',
      teams: 'Команда А vs Команда Б',
      result: 'Победа',
      score: '8-6',
      accuracy: 72,
      duration: '2ч 15мин',
      shots: 16,
      successful: 12
    },
    {
      id: 2,
      date: '2024-01-12',
      teams: 'Команда В vs Команда Г',
      result: 'Поражение',
      score: '5-7',
      accuracy: 65,
      duration: '2ч 30мин',
      shots: 18,
      successful: 11
    },
    {
      id: 3,
      date: '2024-01-10',
      teams: 'Команда Д vs Команда Е',
      result: 'Победа',
      score: '9-4',
      accuracy: 71,
      duration: '1ч 45мин',
      shots: 14,
      successful: 10
    },
    {
      id: 4,
      date: '2024-01-08',
      teams: 'Команда Ж vs Команда З',
      result: 'Победа',
      score: '7-5',
      accuracy: 68,
      duration: '2ч 00мин',
      shots: 15,
      successful: 10
    }
  ])

  const [selectedGame, setSelectedGame] = useState(null)

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          📚 История игр
        </h1>
        <p className="text-lg text-gray-600">
          Просмотр и анализ прошлых игр
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Games List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Список игр
            </h2>
            <div className="space-y-4">
              {games.map((game) => (
                <div
                  key={game.id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                    selectedGame?.id === game.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                  onClick={() => setSelectedGame(game)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-800">{game.teams}</div>
                      <div className="text-sm text-gray-500">{game.date}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-bold ${
                        game.result === 'Победа' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {game.result}
                      </div>
                      <div className="text-sm text-gray-500">{game.score}</div>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
                    <span>Точность: {game.accuracy}%</span>
                    <span>Длительность: {game.duration}</span>
                    <span>Бросков: {game.shots}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Game Details */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Детали игры
            </h2>
            {selectedGame ? (
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-medium text-gray-700 mb-2">Основная информация</div>
                  <div className="space-y-1 text-sm">
                    <div>Дата: {selectedGame.date}</div>
                    <div>Команды: {selectedGame.teams}</div>
                    <div>Результат: {selectedGame.result}</div>
                    <div>Счет: {selectedGame.score}</div>
                  </div>
                </div>

                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="font-medium text-gray-700 mb-2">Статистика</div>
                  <div className="space-y-1 text-sm">
                    <div>Точность: {selectedGame.accuracy}%</div>
                    <div>Всего бросков: {selectedGame.shots}</div>
                    <div>Успешных: {selectedGame.successful}</div>
                    <div>Длительность: {selectedGame.duration}</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    📊 Показать детальный анализ
                  </button>
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    📥 Экспорт данных
                  </button>
                  <button className="w-full bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg font-medium transition-colors">
                    🎯 Сравнить с другими играми
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8">
                <div className="text-4xl mb-2">📋</div>
                <p>Выберите игру для просмотра деталей</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          📈 Общая статистика
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{games.length}</div>
            <div className="text-gray-600">Всего игр</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl font-bold text-green-600">
              {games.filter(g => g.result === 'Победа').length}
            </div>
            <div className="text-gray-600">Побед</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(games.reduce((acc, g) => acc + g.accuracy, 0) / games.length)}%
            </div>
            <div className="text-gray-600">Средняя точность</div>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {games.reduce((acc, g) => acc + g.shots, 0)}
            </div>
            <div className="text-gray-600">Всего бросков</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GameHistory
