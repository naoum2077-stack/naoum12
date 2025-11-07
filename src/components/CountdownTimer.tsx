import React, { useState, useEffect } from 'react'

interface CountdownTimerProps {
  isActive: boolean
  onComplete: () => void
  duration?: number
}

const CountdownTimer: React.FC<CountdownTimerProps> = ({ 
  isActive, 
  onComplete, 
  duration = 11 
}) => {
  const [timeLeft, setTimeLeft] = useState(duration)
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // تحديث الوقت كل ثانية
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    if (!isActive) {
      setTimeLeft(duration)
      return
    }

    if (timeLeft === 0) {
      onComplete()
      return
    }

    const timer = setTimeout(() => {
      setTimeLeft(timeLeft - 1)
    }, 1000)

    return () => {
      clearTimeout(timer)
      clearInterval(timeInterval)
    }
  }, [isActive, timeLeft, onComplete, duration])

  const progress = ((duration - timeLeft) / duration) * 100

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative w-24 h-24">
        {/* Background Circle */}
        <div className="absolute inset-0 rounded-full border-4 border-glass-light"></div>
        
        {/* Progress Circle */}
        <svg className="absolute inset-0 w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="url(#gradient)"
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${progress * 2.89} ${288.88 - progress * 2.89}`}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00BCD4" />
              <stop offset="100%" stopColor="#9C27B0" />
            </linearGradient>
          </defs>
        </svg>
        
        {/* Timer Number */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span 
            className={`text-3xl font-bold text-white transition-all duration-300 ${
              isActive && timeLeft <= 2 ? 'animate-countdown text-accent-blue' : ''
            }`}
          >
            {timeLeft}
          </span>
        </div>
      </div>
      
      <div className="text-center space-y-2">
        <p className="text-white/70 text-sm">
          {isActive ? 'جاري التحليل...' : 'مستعد للتحليل'}
        </p>
        <div className="text-xs text-neon-cyan/60 font-mono">
          <div>الوقت الحالي (UTC): {currentTime.toISOString().slice(11, 19)}</div>
          <div>التاريخ: {currentTime.toISOString().slice(0, 10)}</div>
          <div className="text-neon-green/80">
            {isActive 
              ? `التحليل خلال ${timeLeft} ثانية` 
              : `التحليل المتقدم - يستغرق ${duration} ثانية`
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default CountdownTimer