import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { History, TrendingUp, TrendingDown, BarChart3, Clock, Filter, Search } from 'lucide-react'

interface AnalysisHistory {
  id: string
  pair_symbol: string
  current_price: number
  trend_direction: string
  recommendation: string
  confidence_score: number
  support_level: number
  resistance_level: number
  reasoning: string
  timestamp: string
  timeframe: string
  signal_strength: string
  rsi_value: number
  rsi_signal: string
  fast_sma: number
  slow_sma: number
}

const TradeResults: React.FC = () => {
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisHistory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedPair, setSelectedPair] = useState('ALL')
  const [selectedTimeframe, setSelectedTimeframe] = useState('ALL')
  const [selectedRecommendation, setSelectedRecommendation] = useState('ALL')
  const [searchTerm, setSearchTerm] = useState('')

  // Popular pairs for filter
  const popularPairs = [
    'EUR/USD', 'GBP/USD', 'USD/JPY', 'USD/CHF', 'AUD/USD', 
    'XAU/USD', 'CL/USD', 'SPX', 'NDX'
  ]

  const timeframes = ['1m', '5m', '15m', '30m', '1h', '4h', '1d']

  useEffect(() => {
    fetchAnalysisHistory()
  }, [selectedPair, selectedTimeframe, selectedRecommendation])

  const fetchAnalysisHistory = async () => {
    setIsLoading(true)
    try {
      let query = supabase
        .from('analysis_results')
        .select('*')
        .order('timestamp', { ascending: false })
        .limit(50)

      // Apply filters
      if (selectedPair !== 'ALL') {
        query = query.eq('pair_symbol', selectedPair)
      }
      if (selectedTimeframe !== 'ALL') {
        query = query.eq('timeframe', selectedTimeframe)
      }
      if (selectedRecommendation !== 'ALL') {
        query = query.eq('recommendation', selectedRecommendation)
      }

      const { data, error } = await query

      if (error) throw error

      // Apply search filter
      let filteredData = data || []
      if (searchTerm) {
        filteredData = filteredData.filter(item =>
          item.pair_symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.reasoning?.toLowerCase().includes(searchTerm.toLowerCase())
        )
      }

      setAnalysisHistory(filteredData)
    } catch (error) {
      console.error('Error fetching analysis history:', error)
      setAnalysisHistory([])
    } finally {
      setIsLoading(false)
    }
  }

  const clearFilters = () => {
    setSelectedPair('ALL')
    setSelectedTimeframe('ALL')
    setSelectedRecommendation('ALL')
    setSearchTerm('')
  }

  const getRecommendationIcon = (recommendation: string) => {
    return recommendation === 'BUY' ? (
      <TrendingUp className="w-4 h-4 text-success" />
    ) : (
      <TrendingDown className="w-4 h-4 text-danger" />
    )
  }

  const getRecommendationText = (recommendation: string) => {
    return recommendation === 'BUY' ? 'شراء' : 'بيع'
  }

  const getTrendText = (trend: string) => {
    const trendMap: { [key: string]: string } = {
      'UP': 'صاعد',
      'DOWN': 'هابط',
      'SIDEWAYS': 'متذبذب',
      'STRONG_UP': 'صاعد قوي',
      'STRONG_DOWN': 'هابط قوي'
    }
    return trendMap[trend] || trend
  }

  const getSignalStrengthColor = (strength: string) => {
    const colorMap: { [key: string]: string } = {
      'VERY_STRONG': 'text-purple-400',
      'STRONG': 'text-success',
      'MEDIUM': 'text-warning',
      'WEAK': 'text-danger'
    }
    return colorMap[strength] || 'text-white/70'
  }

  const getSignalStrengthText = (strength: string) => {
    const strengthMap: { [key: string]: string } = {
      'VERY_STRONG': 'قوي جداً',
      'STRONG': 'قوي',
      'MEDIUM': 'متوسط',
      'WEAK': 'ضعيف'
    }
    return strengthMap[strength] || strength
  }

  // Statistics
  const totalAnalyses = analysisHistory.length
  const buyCount = analysisHistory.filter(item => item.recommendation === 'BUY').length
  const sellCount = analysisHistory.filter(item => item.recommendation === 'SELL').length
  const avgConfidence = totalAnalyses > 0 
    ? analysisHistory.reduce((sum, item) => sum + (item.confidence_score || 0), 0) / totalAnalyses 
    : 0

  if (isLoading) {
    return (
      <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-6 bg-glass-medium rounded w-1/3"></div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-16 bg-glass-medium rounded"></div>
            ))}
          </div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-12 bg-glass-medium rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <History className="w-6 h-6 text-accent-blue" />
          <h3 className="text-xl font-bold text-white">تاريخ التحليلات</h3>
        </div>
        <button
          onClick={clearFilters}
          className="text-accent-blue hover:text-accent-blue/80 text-sm font-medium transition-colors"
        >
          مسح المرشحات
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-white/50" />
          <input
            type="text"
            placeholder="البحث في التحليلات..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 bg-glass-medium border border-glass-light rounded-glass text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
          />
        </div>

        {/* Pair Filter */}
        <select
          value={selectedPair}
          onChange={(e) => setSelectedPair(e.target.value)}
          className="px-3 py-2 bg-glass-medium border border-glass-light rounded-glass text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          <option value="ALL">جميع الأزواج</option>
          {popularPairs.map(pair => (
            <option key={pair} value={pair}>{pair}</option>
          ))}
        </select>

        {/* Timeframe Filter */}
        <select
          value={selectedTimeframe}
          onChange={(e) => setSelectedTimeframe(e.target.value)}
          className="px-3 py-2 bg-glass-medium border border-glass-light rounded-glass text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          <option value="ALL">جميع الأطر</option>
          {timeframes.map(tf => (
            <option key={tf} value={tf}>{tf}</option>
          ))}
        </select>

        {/* Recommendation Filter */}
        <select
          value={selectedRecommendation}
          onChange={(e) => setSelectedRecommendation(e.target.value)}
          className="px-3 py-2 bg-glass-medium border border-glass-light rounded-glass text-white text-sm focus:outline-none focus:ring-2 focus:ring-accent-blue/50"
        >
          <option value="ALL">جميع التوصيات</option>
          <option value="BUY">شراء</option>
          <option value="SELL">بيع</option>
        </select>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-4 rounded-lg bg-glass-medium">
          <BarChart3 className="w-6 h-6 text-accent-blue mx-auto mb-2" />
          <p className="text-white/70 text-xs mb-1">إجمالي التحليلات</p>
          <p className="text-white font-bold text-xl">{totalAnalyses}</p>
        </div>
        <div className="text-center p-4 rounded-lg bg-glass-medium">
          <TrendingUp className="w-6 h-6 text-success mx-auto mb-2" />
          <p className="text-white/70 text-xs mb-1">توصيات شراء</p>
          <p className="text-success font-bold text-xl">{buyCount}</p>
        </div>
        <div className="text-center p-4 rounded-lg bg-glass-medium">
          <TrendingDown className="w-6 h-6 text-danger mx-auto mb-2" />
          <p className="text-white/70 text-xs mb-1">توصيات بيع</p>
          <p className="text-danger font-bold text-xl">{sellCount}</p>
        </div>
        <div className="text-center p-4 rounded-lg bg-glass-medium">
          <BarChart3 className="w-6 h-6 text-warning mx-auto mb-2" />
          <p className="text-white/70 text-xs mb-1">متوسط الثقة</p>
          <p className="text-warning font-bold text-xl">{avgConfidence.toFixed(1)}%</p>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-3">
        <h4 className="text-white/90 font-medium flex items-center space-x-2 rtl:space-x-reverse">
          <Clock className="w-4 h-4" />
          <span>آخر التحليلات ({totalAnalyses})</span>
        </h4>
        
        {analysisHistory.length === 0 ? (
          <div className="text-center text-white/60 py-12">
            <History className="w-16 h-16 mx-auto mb-4 text-white/30" />
            <p className="text-lg font-medium mb-2">لا توجد تحليلات</p>
            <p className="text-sm">قم بتشغيل تحليل جديد لعرض التاريخ</p>
          </div>
        ) : (
          <div className="max-h-96 overflow-y-auto space-y-3">
            {analysisHistory.map((analysis) => (
              <div 
                key={analysis.id} 
                className="p-4 rounded-lg bg-glass-medium hover:bg-glass-light transition-all border border-transparent hover:border-accent-blue/30"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Main Info */}
                  <div className="md:col-span-2">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse mb-2">
                      {getRecommendationIcon(analysis.recommendation)}
                      <span className="text-white font-bold text-lg">{analysis.pair_symbol}</span>
                      <span className="text-white/60 text-sm">({analysis.timeframe})</span>
                    </div>
                    <p className="text-white/70 text-sm mb-2">
                      {getRecommendationText(analysis.recommendation)} • الثقة: {analysis.confidence_score}%
                    </p>
                    <p className="text-white/60 text-xs line-clamp-2">
                      {analysis.reasoning?.substring(0, 100)}...
                    </p>
                  </div>

                  {/* Technical Data */}
                  <div className="space-y-1">
                    <p className="text-white/70 text-xs">الاتجاه</p>
                    <p className="text-white text-sm">{getTrendText(analysis.trend_direction)}</p>
                    <p className="text-white/70 text-xs">RSI</p>
                    <p className="text-white text-sm">{analysis.rsi_value?.toFixed(2)}</p>
                  </div>

                  {/* Price & Time */}
                  <div className="space-y-1 text-left md:text-right">
                    <p className="text-white/70 text-xs">السعر</p>
                    <p className="text-white font-bold">{analysis.current_price?.toFixed(5)}</p>
                    <p className="text-white/70 text-xs">قوة الإشارة</p>
                    <p className={`text-sm font-medium ${getSignalStrengthColor(analysis.signal_strength)}`}>
                      {getSignalStrengthText(analysis.signal_strength)}
                    </p>
                    <p className="text-white/50 text-xs mt-2">
                      {new Date(analysis.timestamp).toLocaleDateString('ar-SA', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default TradeResults