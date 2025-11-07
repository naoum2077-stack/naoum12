import React from 'react'

interface StrategyDisplayProps {
  appliedStrategy: {
    name: string
    timeframe: string
    description: string
    primary_indicators: string[]
    risk_level: string
    avg_holding_time: string
    risk_per_trade: number
    win_rate_target: number
    risk_reward_ratio: string
  }
}

export default function StrategyDisplay({ appliedStrategy }: StrategyDisplayProps) {
  if (!appliedStrategy) return null

  const getRiskLevelColor = (level: string) => {
    if (level.includes('منخفض')) return 'text-neon-green'
    if (level.includes('عالي')) return 'text-neon-red'
    return 'text-neon-yellow'
  }

  const getRiskLevelBg = (level: string) => {
    if (level.includes('منخفض')) return 'bg-neon-green/10 border-neon-green/30'
    if (level.includes('عالي')) return 'bg-neon-red/10 border-neon-red/30'
    return 'bg-neon-yellow/10 border-neon-yellow/30'
  }

  return (
    <div className="terminal-panel p-6 border-2 border-cyan-500/50 bg-gradient-to-br from-cyan-900/20 to-blue-900/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-trading font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
          الاستراتيجية المطبقة
        </h3>
        <div className="px-4 py-2 rounded-terminal bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-trading font-bold text-sm">
          {appliedStrategy.timeframe}
        </div>
      </div>

      {/* اسم الاستراتيجية */}
      <div className="mb-6 p-4 bg-glass-dark rounded-terminal border border-cyan-500/30">
        <div className="text-3xl font-trading font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-2">
          {appliedStrategy.name}
        </div>
        <p className="text-neon-cyan/80 text-sm leading-relaxed">
          {appliedStrategy.description}
        </p>
      </div>

      {/* المعلومات الأساسية */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className={`p-4 rounded-terminal border ${getRiskLevelBg(appliedStrategy.risk_level)}`}>
          <div className="text-xs text-neon-cyan/70 mb-1">مستوى المخاطرة</div>
          <div className={`text-xl font-trading font-bold ${getRiskLevelColor(appliedStrategy.risk_level)}`}>
            {appliedStrategy.risk_level}
          </div>
        </div>
        <div className="p-4 bg-glass-dark rounded-terminal border border-glass-border">
          <div className="text-xs text-neon-cyan/70 mb-1">متوسط مدة الصفقة</div>
          <div className="text-xl font-trading font-bold text-neon-cyan">
            {appliedStrategy.avg_holding_time}
          </div>
        </div>
        <div className="p-4 bg-glass-dark rounded-terminal border border-glass-border">
          <div className="text-xs text-neon-cyan/70 mb-1">نسبة المخاطرة للعائد</div>
          <div className="text-xl font-trading font-bold text-neon-magenta">
            {appliedStrategy.risk_reward_ratio}
          </div>
        </div>
      </div>

      {/* معاملات المخاطرة */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-glass-dark rounded-terminal border border-neon-green/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-neon-cyan/70">المخاطرة لكل صفقة</div>
            <div className="text-2xl font-trading font-bold text-neon-green">
              {appliedStrategy.risk_per_trade}%
            </div>
          </div>
          <div className="mt-2 h-2 bg-glass-dark rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-neon-green to-neon-yellow transition-all duration-500"
              style={{ width: `${appliedStrategy.risk_per_trade * 20}%` }}
            />
          </div>
        </div>
        <div className="p-4 bg-glass-dark rounded-terminal border border-neon-yellow/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-neon-cyan/70">نسبة النجاح المستهدفة</div>
            <div className="text-2xl font-trading font-bold text-neon-yellow">
              {appliedStrategy.win_rate_target}%
            </div>
          </div>
          <div className="mt-2 h-2 bg-glass-dark rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-neon-yellow to-neon-green transition-all duration-500"
              style={{ width: `${appliedStrategy.win_rate_target}%` }}
            />
          </div>
        </div>
      </div>

      {/* المؤشرات الأساسية */}
      <div className="p-4 bg-gradient-to-br from-glass-dark to-cyan-900/20 rounded-terminal border border-cyan-500/30">
        <h4 className="text-lg font-trading font-bold text-neon-cyan mb-3">
          المؤشرات الأساسية المستخدمة
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {appliedStrategy.primary_indicators.map((indicator, index) => (
            <div 
              key={index}
              className="flex items-center p-3 bg-glass-dark rounded-terminal border border-glass-border hover:border-cyan-500/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mr-3">
                <span className="text-white text-xs font-trading font-bold">{index + 1}</span>
              </div>
              <span className="text-neon-cyan text-sm">{indicator}</span>
            </div>
          ))}
        </div>
      </div>

      {/* شعار النظام */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center px-6 py-3 rounded-terminal bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-500/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mr-3">
            <span className="text-white text-lg">📊</span>
          </div>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 font-trading font-bold">
            نظام إدارة الاستراتيجيات الذكي
          </span>
        </div>
      </div>
    </div>
  )
}
