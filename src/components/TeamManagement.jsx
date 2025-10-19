import React, { useState } from 'react'

const TeamManagement = () => {
  const [players, setPlayers] = useState([
    {
      id: 1,
      name: 'Иван Петров',
      position: 'Скип',
      age: 28,
      experience: '5 лет',
      games: 12,
      accuracy: 75,
      email: 'ivan.petrov@email.com',
      phone: '+7 (999) 123-45-67'
    },
    {
      id: 2,
      name: 'Мария Сидорова',
      position: 'Третий',
      age: 25,
      experience: '3 года',
      games: 10,
      accuracy: 73,
      email: 'maria.sidorova@email.com',
      phone: '+7 (999) 234-56-78'
    },
    {
      id: 3,
      name: 'Алексей Козлов',
      position: 'Второй',
      age: 30,
      experience: '7 лет',
      games: 8,
      accuracy: 70,
      email: 'alexey.kozlov@email.com',
      phone: '+7 (999) 345-67-89'
    },
    {
      id: 4,
      name: 'Елена Волкова',
      position: 'Лид',
      age: 22,
      experience: '2 года',
      games: 6,
      accuracy: 68,
      email: 'elena.volkova@email.com',
      phone: '+7 (999) 456-78-90'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [newPlayer, setNewPlayer] = useState({
    name: '',
    position: '',
    age: '',
    experience: '',
    email: '',
    phone: ''
  })

  const handleAddPlayer = () => {
    if (newPlayer.name && newPlayer.position) {
      const player = {
        id: Date.now(),
        ...newPlayer,
        games: 0,
        accuracy: 0
      }
      setPlayers([...players, player])
      setNewPlayer({ name: '', position: '', age: '', experience: '', email: '', phone: '' })
      setShowAddForm(false)
    }
  }

  const handleDeletePlayer = (id) => {
    setPlayers(players.filter(p => p.id !== id))
  }

  const positions = ['Скип', 'Третий', 'Второй', 'Лид']

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          👥 Управление командой
        </h1>
        <p className="text-lg text-gray-600">
          Управление игроками и статистикой команды
        </p>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {players.length}
          </div>
          <div className="text-gray-600">Игроков в команде</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {Math.round(players.reduce((acc, p) => acc + p.accuracy, 0) / players.length)}%
          </div>
          <div className="text-gray-600">Средняя точность</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {players.reduce((acc, p) => acc + p.games, 0)}
          </div>
          <div className="text-gray-600">Всего игр</div>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6 text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">
            {Math.round(players.reduce((acc, p) => acc + p.age, 0) / players.length)}
          </div>
          <div className="text-gray-600">Средний возраст</div>
        </div>
      </div>

      {/* Players List */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            Список игроков
          </h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
          >
            ➕ Добавить игрока
          </button>
        </div>

        {/* Add Player Form */}
        {showAddForm && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium text-gray-700 mb-4">Новый игрок</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Имя игрока"
                value={newPlayer.name}
                onChange={(e) => setNewPlayer({...newPlayer, name: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <select
                value={newPlayer.position}
                onChange={(e) => setNewPlayer({...newPlayer, position: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Выберите позицию</option>
                {positions.map(pos => (
                  <option key={pos} value={pos}>{pos}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Возраст"
                value={newPlayer.age}
                onChange={(e) => setNewPlayer({...newPlayer, age: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="text"
                placeholder="Опыт игры"
                value={newPlayer.experience}
                onChange={(e) => setNewPlayer({...newPlayer, experience: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="email"
                placeholder="Email"
                value={newPlayer.email}
                onChange={(e) => setNewPlayer({...newPlayer, email: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <input
                type="tel"
                placeholder="Телефон"
                value={newPlayer.phone}
                onChange={(e) => setNewPlayer({...newPlayer, phone: e.target.value})}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="mt-4 flex space-x-2">
              <button
                onClick={handleAddPlayer}
                className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Сохранить
              </button>
              <button
                onClick={() => setShowAddForm(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
              >
                Отмена
              </button>
            </div>
          </div>
        )}

        {/* Players Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 font-medium text-gray-600">Игрок</th>
                <th className="text-left py-3 font-medium text-gray-600">Позиция</th>
                <th className="text-left py-3 font-medium text-gray-600">Возраст</th>
                <th className="text-left py-3 font-medium text-gray-600">Опыт</th>
                <th className="text-left py-3 font-medium text-gray-600">Игры</th>
                <th className="text-left py-3 font-medium text-gray-600">Точность</th>
                <th className="text-left py-3 font-medium text-gray-600">Действия</th>
              </tr>
            </thead>
            <tbody>
              {players.map((player) => (
                <tr key={player.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3">
                    <div>
                      <div className="font-medium text-gray-700">{player.name}</div>
                      <div className="text-sm text-gray-500">{player.email}</div>
                    </div>
                  </td>
                  <td className="py-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                      {player.position}
                    </span>
                  </td>
                  <td className="py-3 text-gray-700">{player.age}</td>
                  <td className="py-3 text-gray-700">{player.experience}</td>
                  <td className="py-3 text-gray-700">{player.games}</td>
                  <td className="py-3">
                    <span className={`px-2 py-1 rounded-full text-sm font-medium ${
                      player.accuracy >= 70 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {player.accuracy}%
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Редактировать
                      </button>
                      <button
                        onClick={() => handleDeletePlayer(player.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Удалить
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Formation */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          🎯 Формирование команды
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-3">Рекомендуемый состав</h3>
            <div className="space-y-2">
              {positions.map((position, index) => {
                const player = players.find(p => p.position === position)
                return (
                  <div key={position} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">{position}</span>
                    <span className="text-gray-600">
                      {player ? player.name : 'Не назначен'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium text-gray-700 mb-3">Статистика по позициям</h3>
            <div className="space-y-2">
              {positions.map((position) => {
                const positionPlayers = players.filter(p => p.position === position)
                const avgAccuracy = positionPlayers.length > 0 
                  ? Math.round(positionPlayers.reduce((acc, p) => acc + p.accuracy, 0) / positionPlayers.length)
                  : 0
                return (
                  <div key={position} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">{position}</span>
                    <span className="text-gray-600">
                      {positionPlayers.length} игроков, {avgAccuracy}% точность
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamManagement
