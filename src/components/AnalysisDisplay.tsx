import React from 'react'
import { AnalysisResult } from '../lib/supabase'

interface MultiPairAnalysisResult {
  pair_symbol: string
  current_price: number
  recommendation: string
  confidence_score: number
  quality_score: number
  support_level: number
  resistance_level: number
  reasoning: string
  indicators: any
  signal_count: { buy: number; sell: number; total: number }
  timestamp: string
  error?: string
}

interface AnalysisDisplayProps {
  analysis: MultiPairAnalysisResult | AnalysisResult | null
  isLoading: boolean
}

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, isLoading }) => {
  if (isLoading) {
    return (
      <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6 animate-pulse">
        <div className="space-y-4">
          <div className="h-4 bg-glass-medium rounded w-1/3"></div>
          <div className="h-8 bg-glass-medium rounded w-1/2"></div>
          <div className="space-y-2">
            <div className="h-4 bg-glass-medium rounded w-2/3"></div>
            <div className="h-4 bg-glass-medium rounded w-1/2"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6">
        <div className="text-center text-white/70">
          <svg className="w-16 h-16 mx-auto mb-4 text-white/50" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
          </svg>
          <p>اضغط "تشغيل التحليل المتعدد" لتحليل 3-5 أزواج</p>
        </div>
      </div>
    )
  }

  // Check if this is multi-pair analysis data
  const isMultiPairData = 'pair_symbol' in analysis && 'recommendation' in analysis && 'quality_score' in analysis
  const multiPairData = analysis as MultiPairAnalysisResult
  const singlePairData = analysis as AnalysisResult

  // Get data based on type
  const pairSymbol = isMultiPairData ? multiPairData.pair_symbol : (singlePairData.pair_symbol || 'EUR/USD')
  const currentPrice = isMultiPairData ? multiPairData.current_price : singlePairData.current_price
  const recommendation = isMultiPairData ? multiPairData.recommendation : singlePairData.recommendation
  const confidenceScore = isMultiPairData ? multiPairData.confidence_score : singlePairData.confidence_score
  const qualityScore = isMultiPairData ? multiPairData.quality_score : 5
  const supportLevel = isMultiPairData ? multiPairData.support_level : singlePairData.support_level
  const resistanceLevel = isMultiPairData ? multiPairData.resistance_level : singlePairData.resistance_level
  const reasoning = isMultiPairData ? multiPairData.reasoning : singlePairData.reasoning
  
  const trendColor = recommendation === 'BUY' ? 'text-green-400' : 
                    recommendation === 'SELL' ? 'text-red-400' : 'text-yellow-400'
  
  const trendIcon = recommendation === 'BUY' ? '↗' : 
                   recommendation === 'SELL' ? '↘' : '↔'

  return (
    <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Current Price */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">السعر الحالي</p>
          <p className="text-3xl font-bold text-white">
            {currentPrice?.toFixed(5)}
          </p>
          <p className="text-white/60 text-sm mt-1">{pairSymbol}</p>
        </div>

        {/* Recommendation */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">التوصية</p>
          <div className="flex items-center justify-center md:justify-end space-x-2 rtl:space-x-reverse">
            <span className={`text-2xl font-bold ${trendColor}`}>
              {recommendation === 'BUY' ? 'شراء' : 
               recommendation === 'SELL' ? 'بيع' : 
               recommendation === 'HOLD' ? 'انتظار' : 'غير محدد'}
            </span>
            <span className="text-2xl">{trendIcon}</span>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">مستوى الثقة</p>
          <p className="text-xl font-semibold text-blue-400">
            {confidenceScore}%
          </p>
        </div>

        {/* Quality Score */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">نقاط الجودة</p>
          <p className={`text-xl font-semibold ${
            qualityScore >= 8 ? 'text-green-400' :
            qualityScore >= 6 ? 'text-yellow-400' :
            'text-red-400'
          }`}>
            {qualityScore}/10
          </p>
        </div>

        {/* Support Level */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">مستوى الدعم</p>
          <p className="text-xl font-semibold text-green-400">
            {supportLevel?.toFixed(5)}
          </p>
        </div>

        {/* Resistance Level */}
        <div className="text-center md:text-right">
          <p className="text-white/70 text-sm mb-2">مستوى المقاومة</p>
          <p className="text-xl font-semibold text-red-400">
            {resistanceLevel?.toFixed(5)}
          </p>
        </div>
      </div>

      {/* Signal Count for Multi-Pair */}
      {isMultiPairData && multiPairData.signal_count && (
        <div className="mt-4 pt-4 border-t border-glass-light">
          <p className="text-white/70 text-sm mb-2">عدد الإشارات</p>
          <div className="flex justify-center md:justify-end space-x-4 rtl:space-x-reverse text-sm">
            <span className="text-green-400">شراء: {multiPairData.signal_count.buy}</span>
            <span className="text-red-400">بيع: {multiPairData.signal_count.sell}</span>
            <span className="text-blue-400">المجموع: {multiPairData.signal_count.total}</span>
          </div>
        </div>
      )}

      {/* Analysis Reasoning */}
      <div className="mt-6 pt-6 border-t border-glass-light">
        <p className="text-white/70 text-sm mb-2">تفسير التحليل</p>
        <p className="text-white/90 text-sm leading-relaxed text-right">
          {reasoning || 'لا يوجد تفسير متاح'}
        </p>
      </div>
      
      {/* Advanced Indicators for Multi-Pair */}
      {isMultiPairData && multiPairData.indicators && (
        <div className="mt-6 pt-6 border-t border-glass-light">
          <p className="text-white/70 text-sm mb-3">المؤشرات التقنية</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
            {Object.entries(multiPairData.indicators || {}).map(([key, value]) => {
              if (!value) return null
              
              const indicatorValue = typeof value === 'object' && value && 'value' in value ? value.value : value
              const indicatorSignal = typeof value === 'object' && value && 'signal' in value ? value.signal : null
              
              if (indicatorValue == null) return null
              
              return (
                <div key={key} className="bg-black/20 rounded p-2 text-center">
                  <div className="text-white/60 text-xs">{key}</div>
                  <div className="text-white font-bold text-sm">
                    {typeof indicatorValue === 'number' ? indicatorValue.toFixed(4) : String(indicatorValue)}
                  </div>
                  {indicatorSignal && (
                    <div className={`text-xs ${
                      indicatorSignal === 'BUY' || indicatorSignal === 'BULLISH' || indicatorSignal === 'OVERSOLD' ? 'text-green-400' :
                      indicatorSignal === 'SELL' || indicatorSignal === 'BEARISH' || indicatorSignal === 'OVERBOUGHT' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {String(indicatorSignal)}
                    </div>
                  )}
                </div>
              )
            }).filter(Boolean)}
          </div>
        </div>
      )}
    </div>
  )
}

export default AnalysisDisplay