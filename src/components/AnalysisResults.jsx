import React from 'react'

const AnalysisResults = ({ data }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Результаты анализа
      </h2>

      {/* Stats Table */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-700 mb-3">
          Статистика игры
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-2 font-medium text-gray-600">Метрика</th>
                <th className="text-right py-2 font-medium text-gray-600">Значение</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-100">
                <td className="py-2 text-gray-700">Всего бросков</td>
                <td className="py-2 text-right font-semibold text-gray-900">
                  {data.stats.totalShots}
                </td>
              </tr>
              <tr className="border-b border-gray-100">
                <td className="py-2 text-gray-700">Успешных</td>
                <td className="py-2 text-right font-semibold text-green-600">
                  {data.stats.successful}
                </td>
              </tr>
              <tr>
                <td className="py-2 text-gray-700">Точность</td>
                <td className="py-2 text-right font-semibold text-blue-600">
                  {data.stats.accuracy}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Timeline */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-700 mb-3">
          Хронология бросков
        </h3>
        <div className="space-y-2">
          {data.timeline.map((event) => (
            <div key={event.id} className="flex items-center justify-between bg-white rounded-lg p-3 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  event.result === 'Успешный' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="font-medium text-gray-700">{event.shot}</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  event.result === 'Успешный' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-red-100 text-red-700'
                }`}>
                  {event.result}
                </span>
                <span className="text-gray-500 text-sm">{event.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-blue-50 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-700 mb-3">
          🤖 ИИ Анализ
        </h3>
        <div className="bg-white rounded-lg p-4 border-l-4 border-blue-500">
          <p className="text-gray-700 leading-relaxed">
            {data.insights}
          </p>
        </div>
      </div>

      {/* Live Update Indicator */}
      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>Обновления в реальном времени активны</span>
      </div>
      
      {/* Real-time Updates Log */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-medium text-gray-700 mb-3">
          🔄 Последние обновления
        </h3>
        <div className="space-y-2 max-h-32 overflow-y-auto">
          {data.recentUpdates && data.recentUpdates.length > 0 ? (
            data.recentUpdates.map((update, index) => (
              <div key={index} className="text-sm text-gray-600 bg-white rounded p-2">
                <span className="text-gray-500">{update.time}:</span> {update.message}
              </div>
            ))
          ) : (
            <div className="text-sm text-gray-500 italic">
              Ожидание обновлений...
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AnalysisResults
