import React from 'react'

const CurlingRink = ({ stones = [] }) => {
  const rinkWidth = 400
  const rinkHeight = 300
  
  // Mock curling rink dimensions
  const houseRadius = 60
  const centerX = rinkWidth / 2
  const centerY = rinkHeight / 2

  return (
    <div className="flex justify-center">
      <svg 
        width={rinkWidth} 
        height={rinkHeight} 
        className="border border-gray-300 rounded-lg bg-gradient-to-b from-blue-100 to-blue-200"
      >
        {/* Ice surface */}
        <rect 
          x="0" 
          y="0" 
          width={rinkWidth} 
          height={rinkHeight} 
          fill="#f0f9ff" 
          stroke="#e5e7eb" 
          strokeWidth="2"
        />
        
        {/* Center line */}
        <line 
          x1={centerX} 
          y1="0" 
          x2={centerX} 
          y2={rinkHeight} 
          stroke="#374151" 
          strokeWidth="2" 
          strokeDasharray="5,5"
        />
        
        {/* House circles */}
        <circle 
          cx={centerX} 
          cy={centerY} 
          r={houseRadius} 
          fill="none" 
          stroke="#374151" 
          strokeWidth="2"
        />
        <circle 
          cx={centerX} 
          cy={centerY} 
          r={houseRadius * 0.7} 
          fill="none" 
          stroke="#374151" 
          strokeWidth="1"
        />
        <circle 
          cx={centerX} 
          cy={centerY} 
          r={houseRadius * 0.4} 
          fill="none" 
          stroke="#374151" 
          strokeWidth="1"
        />
        
        {/* Button (center) */}
        <circle 
          cx={centerX} 
          cy={centerY} 
          r="3" 
          fill="#374151"
        />
        
        {/* Stones */}
        {stones.map((stone) => (
          <g key={stone.id}>
            <circle
              cx={stone.x}
              cy={stone.y}
              r="12"
              fill={stone.color === 'blue' ? '#3b82f6' : '#ef4444'}
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={stone.x}
              y={stone.y + 4}
              textAnchor="middle"
              className="text-xs font-bold fill-white"
            >
              {stone.id}
            </text>
          </g>
        ))}
        
        {/* Legend */}
        <g transform="translate(10, 10)">
          <rect x="0" y="0" width="120" height="60" fill="white" fillOpacity="0.9" stroke="#e5e7eb" strokeWidth="1" rx="4"/>
          <text x="10" y="20" className="text-xs font-medium fill-gray-700">Легенда:</text>
          <circle cx="20" cy="35" r="8" fill="#3b82f6" stroke="#ffffff" strokeWidth="1"/>
          <text x="35" y="40" className="text-xs fill-gray-600">Домашняя команда</text>
          <circle cx="20" cy="50" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="1"/>
          <text x="35" y="55" className="text-xs fill-gray-600">Гостевая команда</text>
        </g>
      </svg>
    </div>
  )
}

export default CurlingRink
