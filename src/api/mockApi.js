// Mock API endpoint for video analysis
export const analyzeVideo = async (videoFile) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  // Return mock analysis data
  return {
    success: true,
    data: {
      stones: [
        { id: 1, x: 200, y: 150, color: 'blue', team: 'home' },
        { id: 2, x: 300, y: 200, color: 'red', team: 'away' },
        { id: 3, x: 250, y: 180, color: 'blue', team: 'home' },
        { id: 4, x: 350, y: 220, color: 'red', team: 'away' },
        { id: 5, x: 280, y: 160, color: 'blue', team: 'home' }
      ],
      stats: {
        totalShots: 12,
        successful: 8,
        accuracy: 66.7
      },
      timeline: [
        { id: 1, shot: 'Бросок 1', result: 'Успешный', time: '00:15' },
        { id: 2, shot: 'Бросок 2', result: 'Промах', time: '00:32' },
        { id: 3, shot: 'Бросок 3', result: 'Успешный', time: '00:48' },
        { id: 4, shot: 'Бросок 4', result: 'Успешный', time: '01:05' }
      ],
      insights: 'Команда показала лучшие результаты в атакующих бросках в последнем раунде. Рекомендуется улучшить точность защитных бросков.',
      recentUpdates: [
        { time: '14:32:15', message: 'Анализ видео завершен' },
        { time: '14:32:18', message: 'Обнаружено 5 камней на поле' },
        { time: '14:32:21', message: 'Расчет статистики завершен' }
      ]
    }
  }
}

// Mock WebSocket simulation
export class MockWebSocket {
  constructor(url) {
    this.url = url
    this.listeners = {}
    this.isConnected = false
    
    // Simulate connection
    setTimeout(() => {
      this.isConnected = true
      this.trigger('open')
    }, 1000)
  }
  
  addEventListener(event, callback) {
    if (!this.listeners[event]) {
      this.listeners[event] = []
    }
    this.listeners[event].push(callback)
  }
  
  trigger(event, data) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(data))
    }
  }
  
  send(data) {
    console.log('Mock WebSocket send:', data)
  }
  
  close() {
    this.isConnected = false
    this.trigger('close')
  }
}

// Mock real-time updates
export const startRealTimeUpdates = (callback) => {
  const interval = setInterval(() => {
    const now = new Date()
    const timeString = now.toLocaleTimeString('ru-RU')
    
    const update = {
      timestamp: now.toISOString(),
      stones: [
        { id: 1, x: 200 + Math.random() * 20, y: 150 + Math.random() * 20, color: 'blue', team: 'home' },
        { id: 2, x: 300 + Math.random() * 20, y: 200 + Math.random() * 20, color: 'red', team: 'away' },
        { id: 3, x: 250 + Math.random() * 20, y: 180 + Math.random() * 20, color: 'blue', team: 'home' }
      ],
      newEvents: [
        { id: Date.now(), shot: `Бросок ${Math.floor(Math.random() * 10)}`, result: Math.random() > 0.5 ? 'Успешный' : 'Промах', time: '01:30' }
      ],
      recentUpdates: [
        { time: timeString, message: 'Обновление позиций камней' },
        { time: timeString, message: 'Новый бросок зафиксирован' }
      ]
    }
    callback(update)
  }, 3000)
  
  return () => clearInterval(interval)
}
