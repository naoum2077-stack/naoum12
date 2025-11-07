import React from 'react'

interface GeminiAnalysisProps {
  geminiDetails: {
    recommendation: string
    confidence_score: number
    accuracy_percentage: number
    risk_level: string
    detailed_reasoning: string
    technical_summary: string
    entry_point: number
    stop_loss: number
    take_profit: number
    key_factors: string[]
    risk_assessment: {
      level: string
      factors: string[]
      volatility: string
    }
  }
  pairSymbol: string
}

export default function GeminiAnalysisDisplay({ geminiDetails, pairSymbol }: GeminiAnalysisProps) {
  if (!geminiDetails) return null

  const getRecommendationColor = (rec: string) => {
    switch (rec) {
      case 'BUY':
        return 'text-neon-green'
      case 'SELL':
        return 'text-neon-red'
      default:
        return 'text-neon-yellow'
    }
  }

  const getRecommendationBg = (rec: string) => {
    switch (rec) {
      case 'BUY':
        return 'bg-neon-green/20 border-neon-green'
      case 'SELL':
        return 'bg-neon-red/20 border-neon-red'
      default:
        return 'bg-neon-yellow/20 border-neon-yellow'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk.toUpperCase()) {
      case 'LOW':
        return 'text-neon-green'
      case 'HIGH':
        return 'text-neon-red'
      default:
        return 'text-neon-yellow'
    }
  }

  return (
    <div className="terminal-panel p-6 border-2 border-purple-500/50 bg-gradient-to-br from-purple-900/20 to-pink-900/20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-trading font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
          تحليل Gemini AI المتقدم
        </h3>
        <div className="px-4 py-2 rounded-terminal bg-gradient-to-r from-purple-600 to-pink-600 text-white font-trading font-bold">
          {pairSymbol}
        </div>
      </div>

      {/* التوصية الرئيسية */}
      <div className={`mb-6 p-6 rounded-terminal border-2 ${getRecommendationBg(geminiDetails.recommendation)}`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-sm text-neon-cyan/70 mb-2">التوصية</div>
            <div className={`text-4xl font-trading font-bold ${getRecommendationColor(geminiDetails.recommendation)}`}>
              {geminiDetails.recommendation === 'BUY' ? 'شراء' :
               geminiDetails.recommendation === 'SELL' ? 'بيع' : 'انتظار'}
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-neon-cyan/70 mb-2">مستوى الثقة</div>
            <div className="text-4xl font-trading font-bold text-neon-cyan">
              {geminiDetails.confidence_score}%
            </div>
          </div>
          <div className="text-center">
            <div className="text-sm text-neon-cyan/70 mb-2">الدقة المتوقعة</div>
            <div className="text-4xl font-trading font-bold text-neon-green">
              {geminiDetails.accuracy_percentage}%
            </div>
          </div>
        </div>
      </div>

      {/* الملخص الفني */}
      <div className="mb-6 p-4 bg-glass-dark rounded-terminal border border-glass-border">
        <h4 className="text-lg font-trading font-bold text-neon-cyan mb-3">الملخص الفني</h4>
        <p className="text-neon-cyan/90 leading-relaxed">{geminiDetails.technical_summary}</p>
      </div>

      {/* نقاط الدخول والخروج */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-glass-dark rounded-terminal border border-neon-green/30">
          <div className="text-sm text-neon-cyan/70 mb-1">نقطة الدخول</div>
          <div className="text-2xl font-trading font-bold text-neon-green">
            {geminiDetails.entry_point.toFixed(5)}
          </div>
        </div>
        <div className="p-4 bg-glass-dark rounded-terminal border border-neon-red/30">
          <div className="text-sm text-neon-cyan/70 mb-1">وقف الخسارة</div>
          <div className="text-2xl font-trading font-bold text-neon-red">
            {geminiDetails.stop_loss.toFixed(5)}
          </div>
        </div>
        <div className="p-4 bg-glass-dark rounded-terminal border border-neon-yellow/30">
          <div className="text-sm text-neon-cyan/70 mb-1">جني الأرباح</div>
          <div className="text-2xl font-trading font-bold text-neon-yellow">
            {geminiDetails.take_profit.toFixed(5)}
          </div>
        </div>
      </div>

      {/* العوامل الرئيسية */}
      <div className="mb-6">
        <h4 className="text-lg font-trading font-bold text-neon-cyan mb-3">العوامل الرئيسية للقرار</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {geminiDetails.key_factors.map((factor, index) => (
            <div key={index} className="flex items-start p-3 bg-glass-dark rounded-terminal border border-glass-border">
              <div className="w-6 h-6 rounded-full bg-neon-cyan/20 flex items-center justify-center mr-3 mt-0.5">
                <span className="text-neon-cyan text-sm font-trading font-bold">{index + 1}</span>
              </div>
              <span className="text-neon-cyan/90 flex-1">{factor}</span>
            </div>
          ))}
        </div>
      </div>

      {/* تقييم المخاطر */}
      <div className="mb-6 p-4 bg-glass-dark rounded-terminal border-2 border-neon-magenta/30">
        <h4 className="text-lg font-trading font-bold text-neon-magenta mb-3">تقييم المخاطر</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="text-sm text-neon-cyan/70 mb-1">مستوى المخاطر</div>
            <div className={`text-2xl font-trading font-bold ${getRiskColor(geminiDetails.risk_assessment.level)}`}>
              {geminiDetails.risk_assessment.level === 'LOW' ? 'منخفض' :
               geminiDetails.risk_assessment.level === 'HIGH' ? 'عالي' : 'متوسط'}
            </div>
          </div>
          <div>
            <div className="text-sm text-neon-cyan/70 mb-1">التقلبات</div>
            <div className={`text-2xl font-trading font-bold ${geminiDetails.risk_assessment.volatility === 'HIGH' ? 'text-neon-red' : 'text-neon-green'}`}>
              {geminiDetails.risk_assessment.volatility === 'HIGH' ? 'عالية' : 'منخفضة'}
            </div>
          </div>
        </div>
      </div>

      {/* التحليل التفصيلي */}
      <div className="p-4 bg-gradient-to-br from-glass-dark to-purple-900/20 rounded-terminal border border-purple-500/30">
        <h4 className="text-lg font-trading font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-3">
          التحليل التفصيلي من Gemini
        </h4>
        <p className="text-neon-cyan/90 leading-relaxed whitespace-pre-wrap">
          {geminiDetails.detailed_reasoning}
        </p>
      </div>

      {/* شعار Gemini */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center px-6 py-3 rounded-terminal bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/50">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mr-3">
            <span className="text-white text-lg">🧠</span>
          </div>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-trading font-bold">
            Powered by Google Gemini AI 2.0
          </span>
        </div>
      </div>
    </div>
  )
}
