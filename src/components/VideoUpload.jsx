import React, { useRef, useState } from 'react'

const VideoUpload = ({ onVideoUpload, videoUrl }) => {
  const fileInputRef = useRef(null)
  const [isCameraMode, setIsCameraMode] = useState(false)
  const [cameraStream, setCameraStream] = useState(null)

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type.startsWith('video/')) {
      onVideoUpload(file)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current.click()
  }

  const handleCameraToggle = async () => {
    if (isCameraMode) {
      // Stop camera
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop())
        setCameraStream(null)
      }
      setIsCameraMode(false)
    } else {
      // Start camera (mock implementation)
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: true, 
          audio: false 
        })
        setCameraStream(stream)
        setIsCameraMode(true)
      } catch (error) {
        console.log('Camera access denied or not available')
        // Fallback to mock camera
        setIsCameraMode(true)
      }
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Загрузка видео
      </h2>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleUploadClick}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors border-2 border-dashed border-gray-300 hover:border-gray-400"
        >
          📁 Загрузить видео
        </button>
        
        <button
          onClick={handleCameraToggle}
          className={`flex-1 py-3 px-6 rounded-lg font-medium transition-colors ${
            isCameraMode 
              ? 'bg-red-500 hover:bg-red-600 text-white' 
              : 'bg-green-500 hover:bg-green-600 text-white'
          }`}
        >
          {isCameraMode ? '📹 Остановить камеру' : '📹 Использовать камеру'}
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* Mock Camera Preview */}
      {isCameraMode && (
        <div className="mt-4">
          <div className="bg-gray-900 rounded-lg p-4 text-center">
            <div className="text-white mb-2">📹 Камера активна</div>
            <div className="bg-gray-800 rounded-lg h-48 flex items-center justify-center">
              <div className="text-gray-400">
                {cameraStream ? (
                  <video 
                    autoPlay 
                    muted 
                    className="w-full h-full object-cover rounded-lg"
                    ref={(video) => {
                      if (video && cameraStream) {
                        video.srcObject = cameraStream
                      }
                    }}
                  />
                ) : (
                  'Превью камеры (мок)'
                )}
              </div>
            </div>
            <p className="text-gray-300 text-sm mt-2">
              Нажмите "Начать анализ" для записи и анализа
            </p>
          </div>
        </div>
      )}

      {videoUrl && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 text-sm">
            ✅ Видео успешно загружено
          </p>
        </div>
      )}
    </div>
  )
}

export default VideoUpload
