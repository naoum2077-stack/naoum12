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

interface RecommendationPanelProps {
  analysis: MultiPairAnalysisResult | AnalysisResult | null
  isLoading: boolean
  isCountdownActive?: boolean
}

const RecommendationPanel: React.FC<RecommendationPanelProps> = ({ analysis, isLoading, isCountdownActive }) => {
  if (isLoading) {
    return (
      <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-8 animate-pulse">
        <div className="text-center space-y-4">
          <div className="h-8 bg-glass-medium rounded w-1/2 mx-auto"></div>
          <div className="h-4 bg-glass-medium rounded w-1/3 mx-auto"></div>
        </div>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-8">
        <div className="text-center text-white/70">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-glass-medium flex items-center justify-center">
            <svg className="w-8 h-8 text-white/50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          <p className="text-lg font-medium">
            {isLoading ? 'جاري التحليل...' : 
             isCountdownActive ? 'العد التنازلي نشط...' : 
             'انتظار التوصية القادمة...'}
          </p>
          <p className="text-white/50 text-sm mt-2">
            اضغط "تشغيل التحليل المتعدد" للحصول على توصية جديدة
          </p>
        </div>
      </div>
    )
  }

  // Check if this is multi-pair analysis data
  const isMultiPairData = 'pair_symbol' in analysis && 'recommendation' in analysis && 'quality_score' in analysis
  const multiPairData = analysis as MultiPairAnalysisResult
  const singlePairData = analysis as AnalysisResult
  
  // Get data based on type
  const recommendation = isMultiPairData ? multiPairData.recommendation : singlePairData.recommendation
  const confidenceScore = isMultiPairData ? multiPairData.confidence_score : singlePairData.confidence_score
  const qualityScore = isMultiPairData ? multiPairData.quality_score : 5
  const timestamp = isMultiPairData ? multiPairData.timestamp : singlePairData.timestamp
  const pairSymbol = isMultiPairData ? multiPairData.pair_symbol : (singlePairData.pair_symbol || 'EUR/USD')
  
  const isBuy = recommendation === 'BUY'
  const isHold = recommendation === 'HOLD'
  const recommendationColor = isBuy ? 'text-green-400' : isHold ? 'text-yellow-400' : 'text-red-400'
  const bgGradient = isBuy ? 'bg-gradient-to-br from-green-500/20 to-green-500/10' : 
                    isHold ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-500/10' : 
                    'bg-gradient-to-br from-red-500/20 to-red-500/10'
  const borderColor = isBuy ? 'border-green-500/30' : isHold ? 'border-yellow-500/30' : 'border-red-500/30'
  const glowColor = isBuy ? 'shadow-[0_0_30px_rgba(0,230,118,0.3)]' : 
                   isHold ? 'shadow-[0_0_30px_rgba(255,193,7,0.3)]' :
                   'shadow-[0_0_30px_rgba(255,23,68,0.3)]'
  const buttonColor = isBuy ? 'bg-green-500 hover:bg-green-500/90 shadow-[0_0_20px_rgba(0,230,118,0.4)]' :
                     isHold ? 'bg-yellow-500 hover:bg-yellow-500/90 shadow-[0_0_20px_rgba(255,193,7,0.4)]' :
                     'bg-red-500 hover:bg-red-500/90 shadow-[0_0_20px_rgba(255,23,68,0.4)]'

  return (
    <div className={`backdrop-blur-glass ${bgGradient} border ${borderColor} rounded-glass ${glowColor} p-8 animate-fade-in`}>
      <div className="text-center">
        {/* Recommendation Icon */}
        <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center animate-pulse-glow ${
          isBuy ? 'bg-green-500' : isHold ? 'bg-yellow-500' : 'bg-red-500'
        }`}>
          {isBuy ? (
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 14l5-5 5 5z"/>
            </svg>
          ) : isHold ? (
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
            </svg>
          ) : (
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 10l5 5 5-5z"/>
            </svg>
          )}
        </div>

        {/* Recommendation Text */}
        <h2 className={`text-4xl font-bold mb-4 ${recommendationColor}`}>
          {recommendation === 'BUY' ? 'شراء' : 
           recommendation === 'SELL' ? 'بيع' : 
           recommendation === 'HOLD' ? 'انتظار' : 'غير محدد'}
        </h2>

        {/* Pair Symbol for Multi-Pair Analysis */}
        {isMultiPairData && (
          <p className="text-white/70 text-sm mb-4">{pairSymbol}</p>
        )}

        {/* Quality Score */}
        <div className="mb-4">
          <p className="text-white/70 text-sm mb-2">نقاط الجودة</p>
          <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
            <div className="w-32 h-2 bg-glass-medium rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-1000 ease-out ${
                  qualityScore >= 8 ? 'bg-green-400' :
                  qualityScore >= 6 ? 'bg-yellow-400' :
                  'bg-red-400'
                }`}
                style={{ width: `${(qualityScore / 10) * 100}%` }}
              ></div>
            </div>
            <span className={`text-lg font-bold ${
              qualityScore >= 8 ? 'text-green-400' :
              qualityScore >= 6 ? 'text-yellow-400' :
              'text-red-400'
            }`}>
              {qualityScore}/10
            </span>
          </div>
        </div>

        {/* Confidence Score */}
        <div className="mb-6">
          <p className="text-white/70 text-sm mb-2">مستوى الثقة</p>
          <div className="flex items-center justify-center space-x-3 rtl:space-x-reverse">
            <div className="w-32 h-2 bg-glass-medium rounded-full overflow-hidden">
              <div 
                className={`h-full ${isBuy ? 'bg-green-400' : isHold ? 'bg-yellow-400' : 'bg-red-400'} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: `${confidenceScore}%` }}
              ></div>
            </div>
            <span className={`text-lg font-bold ${recommendationColor}`}>
              {confidenceScore}%
            </span>
          </div>
        </div>

        {/* Signal Count for Multi-Pair */}
        {isMultiPairData && multiPairData.signal_count && (
          <div className="mb-6 p-4 bg-black/20 rounded-lg">
            <p className="text-white/70 text-sm mb-2">توزيع الإشارات</p>
            <div className="flex justify-center space-x-4 rtl:space-x-reverse text-sm">
              <span className="text-green-400">شراء: {multiPairData.signal_count.buy}</span>
              <span className="text-red-400">بيع: {multiPairData.signal_count.sell}</span>
            </div>
          </div>
        )}

        {/* Action Button */}
        <button 
          className={`px-8 py-4 rounded-glass font-bold text-white transition-all duration-300 transform hover:scale-105 ${buttonColor}`}
        >
          {recommendation === 'BUY' ? 'تنفيذ عملية شراء' : 
           recommendation === 'SELL' ? 'تنفيذ عملية بيع' : 
           'مراقبة الوضع'}
        </button>

        {/* Timestamp */}
        <p className="text-white/50 text-xs mt-4">
          آخر تحديث: {new Date(timestamp).toLocaleTimeString('ar-SA')}
        </p>
      </div>
    </div>
  )
}

export default RecommendationPanel