import React, { useState, useRef, useEffect } from 'react'
import VideoUpload from './VideoUpload'
import AnalysisResults from './AnalysisResults'
import CurlingRink from './CurlingRink'
import { analyzeVideo, startRealTimeUpdates } from '../api/mockApi'

const VideoAnalysis = () => {
  const [videoFile, setVideoFile] = useState(null)
  const [videoUrl, setVideoUrl] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisData, setAnalysisData] = useState(null)
  const [showResults, setShowResults] = useState(false)
  const [realTimeUpdates, setRealTimeUpdates] = useState([])

  const handleVideoUpload = (file) => {
    setVideoFile(file)
    const url = URL.createObjectURL(file)
    setVideoUrl(url)
    setShowResults(false)
    setAnalysisData(null)
  }

  const handleStartAnalysis = async () => {
    if (!videoFile) return

    setIsAnalyzing(true)
    
    try {
      const result = await analyzeVideo(videoFile)
      if (result.success) {
        setAnalysisData(result.data)
        setShowResults(true)
      }
    } catch (error) {
      console.error('Analysis failed:', error)
    } finally {
      setIsAnalyzing(false)
    }
  }

  // Real-time updates effect
  useEffect(() => {
    if (showResults && analysisData) {
      const stopUpdates = startRealTimeUpdates((update) => {
        setRealTimeUpdates(prev => [...prev.slice(-4), update])
        
        // Update stones positions and recent updates
        setAnalysisData(prev => ({
          ...prev,
          stones: update.stones,
          timeline: [...prev.timeline, ...update.newEvents],
          recentUpdates: [...(prev.recentUpdates || []), ...update.recentUpdates].slice(-5)
        }))
      })

      return stopUpdates
    }
  }, [showResults, analysisData])

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          🥌 Анализатор видео игры в кёрлинг
        </h1>
        <p className="text-lg text-gray-600">
          Загрузите видео или используйте камеру для анализа игры
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Video Upload Section */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <VideoUpload 
            onVideoUpload={handleVideoUpload}
            videoUrl={videoUrl}
          />
          
          {videoUrl && (
            <div className="mt-6">
              <video 
                controls 
                className="w-full rounded-lg shadow-md"
                src={videoUrl}
              >
                Ваш браузер не поддерживает видео элемент.
              </video>
              
              <button
                onClick={handleStartAnalysis}
                disabled={isAnalyzing}
                className="mt-4 w-full bg-curling-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isAnalyzing ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Анализируем...
                  </div>
                ) : (
                  'Начать анализ'
                )}
              </button>
            </div>
          )}
        </div>

        {/* Analysis Results */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {showResults && analysisData ? (
            <AnalysisResults data={analysisData} />
          ) : (
            <div className="text-center text-gray-500 py-12">
              <div className="text-6xl mb-4">📊</div>
              <p>Результаты анализа появятся здесь после обработки видео</p>
            </div>
          )}
        </div>
      </div>

      {/* Curling Rink Visualization */}
      {showResults && analysisData && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Визуализация позиций камней
          </h2>
          <CurlingRink stones={analysisData.stones} />
        </div>
      )}
    </div>
  )
}

export default VideoAnalysis
