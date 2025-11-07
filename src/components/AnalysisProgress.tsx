import React from 'react'

interface AnalysisProgressProps {
  isActive: boolean
  currentStep: number
  totalSteps: number
  stepNames: string[]
}

const AnalysisProgress: React.FC<AnalysisProgressProps> = ({
  isActive,
  currentStep,
  totalSteps,
  stepNames
}) => {
  if (!isActive) return null

  const progressPercentage = (currentStep / totalSteps) * 100

  return (
    <div className="bg-glass-dark rounded-terminal p-6 border border-secondary/30 mb-8">
      <h3 className="text-lg font-trading font-bold text-neon-cyan mb-4 text-center">
        🔍 مراحل التحليل المتقدم
      </h3>
      
      {/* Progress Bar */}
      <div className="w-full bg-glass-medium rounded-full h-3 mb-6">
        <div 
          className="bg-gradient-to-r from-neon-cyan to-neon-green h-3 rounded-full transition-all duration-1000 ease-out shadow-glow-cyan"
          style={{ width: `${progressPercentage}%` }}
        ></div>
      </div>
      
      {/* Progress Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stepNames.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = stepNumber <= currentStep
          const isCurrent = stepNumber === currentStep
          
          return (
            <div 
              key={index}
              className={`relative p-4 rounded-terminal border transition-all duration-500 ${
                isCompleted 
                  ? 'bg-neon-green/20 border-neon-green text-neon-green' 
                  : isCurrent
                  ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan animate-pulse-glow-blue'
                  : 'bg-glass-medium border-secondary/30 text-white/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  isCompleted 
                    ? 'bg-neon-green text-terminal-black' 
                    : isCurrent
                    ? 'bg-neon-cyan text-terminal-black'
                    : 'bg-secondary text-white/50'
                }`}>
                  {isCompleted ? '✓' : stepNumber}
                </div>
                <div className="flex-1">
                  <p className={`text-sm font-trading font-medium ${
                    isCompleted ? 'text-neon-green' 
                    : isCurrent ? 'text-neon-cyan' 
                    : 'text-white/50'
                  }`}>
                    {step}
                  </p>
                  {isCurrent && (
                    <div className="flex items-center mt-1">
                      <div className="w-2 h-2 bg-neon-cyan rounded-full animate-ping mr-2"></div>
                      <span className="text-xs text-neon-cyan">جاري...</span>
                    </div>
                  )}
                  {isCompleted && (
                    <div className="flex items-center mt-1">
                      <div className="w-2 h-2 bg-neon-green rounded-full mr-2"></div>
                      <span className="text-xs text-neon-green">مكتمل</span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Progress bar for current step */}
              {isCurrent && (
                <div className="absolute bottom-0 left-4 right-4 h-1 bg-glass-medium rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan rounded-full animate-pulse-glow-blue" 
                       style={{ width: '70%', animation: 'pulse 2s ease-in-out infinite' }}>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      
      {/* ETA */}
      <div className="mt-6 text-center">
        <p className="text-sm text-white/70">
          المرحلة <span className="text-neon-cyan font-bold">{currentStep}</span> من <span className="text-neon-green font-bold">{totalSteps}</span> - 
          متبقي <span className="text-neon-yellow font-bold">{Math.max(11 - (currentStep * 2.75), 0)}</span> ثانية تقريباً
        </p>
      </div>
    </div>
  )
}

export default AnalysisProgress