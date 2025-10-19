import React from 'react'
import { Link } from 'react-router-dom'

const MainLanding = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-curling-ice to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="text-8xl mb-8">🥌</div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Анализ игры в кёрлинг
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Современная платформа для анализа игр в кёрлинг с использованием искусственного интеллекта. 
              Улучшайте свою игру с помощью детальной аналитики и стратегического планирования.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/auth"
                className="bg-curling-blue hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
              >
                Начать анализ
              </Link>
              <Link
                to="/features"
                className="bg-white hover:bg-gray-50 text-curling-blue px-8 py-4 rounded-lg text-lg font-semibold border-2 border-curling-blue transition-colors"
              >
                Узнать больше
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Возможности платформы
            </h2>
            <p className="text-xl text-gray-600">
              Все необходимые инструменты для профессионального анализа кёрлинга
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎥</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Анализ видео
              </h3>
              <p className="text-gray-600">
                Загружайте видео игр и получайте детальный анализ с помощью ИИ. 
                Автоматическое распознавание бросков и их результатов.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Статистика и аналитика
              </h3>
              <p className="text-gray-600">
                Подробная статистика по играм, игрокам и команде. 
                Отслеживайте прогресс и выявляйте области для улучшения.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="text-5xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Стратегическое планирование
              </h3>
              <p className="text-gray-600">
                Планируйте стратегии игры с помощью интерактивных инструментов. 
                Симулируйте различные сценарии и принимайте обоснованные решения.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How it Works Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Как это работает
            </h2>
            <p className="text-xl text-gray-600">
              Простой процесс для получения максимальной пользы
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-curling-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Загрузите видео
              </h3>
              <p className="text-gray-600">
                Загрузите запись игры или используйте камеру для записи в реальном времени
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-curling-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                ИИ анализ
              </h3>
              <p className="text-gray-600">
                Наш ИИ автоматически анализирует видео и определяет все броски и их результаты
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-curling-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Получите результаты
              </h3>
              <p className="text-gray-600">
                Просматривайте детальную статистику, визуализацию и рекомендации по улучшению
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-curling-blue text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Улучшайте игру
              </h3>
              <p className="text-gray-600">
                Используйте полученные данные для планирования стратегий и улучшения результатов
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-curling-blue">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Готовы начать?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Присоединяйтесь к командам, которые уже используют нашу платформу для улучшения своих результатов
          </p>
          <Link
            to="/auth"
            className="bg-white hover:bg-gray-100 text-curling-blue px-8 py-4 rounded-lg text-lg font-semibold transition-colors inline-block"
          >
            Создать аккаунт
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="text-4xl mb-4">🥌</div>
            <h3 className="text-2xl font-bold mb-4">Платформа анализа кёрлинга</h3>
            <p className="text-gray-400 mb-6">
              Современные технологии для профессионального кёрлинга
            </p>
            <div className="flex justify-center space-x-6">
              <Link to="/auth" className="text-gray-400 hover:text-white transition-colors">
                Войти
              </Link>
              <Link to="/auth" className="text-gray-400 hover:text-white transition-colors">
                Регистрация
              </Link>
              <span className="text-gray-400">© 2024 Curling Analysis Platform</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MainLanding
