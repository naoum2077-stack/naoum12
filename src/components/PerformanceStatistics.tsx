import React, { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

interface StrategyStats {
  strategy_name: string
  strategy_timeframe: string
  total_analyses: number
  total_wins: number
  total_losses: number
  total_pending: number
  win_rate: number
  average_profit_loss: number
  last_updated: string
}

interface PerformanceStatisticsProps {
  isVisible: boolean
  onClose: () => void
}

export default function PerformanceStatistics({ isVisible, onClose }: PerformanceStatisticsProps) {
  const [statistics, setStatistics] = useState<StrategyStats[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isVisible) {
      fetchStatistics()
    }
  }, [isVisible])

  const fetchStatistics = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase.functions.invoke('get-strategy-statistics', {
        method: 'GET'
      })

      if (error) throw error

      if (data && data.data && data.data.strategies) {
        setStatistics(data.data.strategies)
      }
    } catch (err: any) {
      console.error('خطأ في جلب الإحصائيات:', err)
      setError(err.message || 'فشل في جلب الإحصائيات')
    } finally {
      setLoading(false)
    }
  }

  if (!isVisible) return null

  const getWinRateColor = (rate: number) => {
    if (rate >= 60) return 'text-neon-green'
    if (rate >= 50) return 'text-neon-yellow'
    return 'text-neon-red'
  }

  const getWinRateBg = (rate: number) => {
    if (rate >= 60) return 'bg-neon-green/10 border-neon-green/30'
    if (rate >= 50) return 'bg-neon-yellow/10 border-neon-yellow/30'
    return 'bg-neon-red/10 border-neon-red/30'
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-6xl max-h-[90vh] overflow-y-auto mx-4">
        <div className="terminal-panel p-6 border-2 border-neon-magenta/50 bg-gradient-to-br from-purple-900/30 to-pink-900/30">
          {/* الهيدر */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-trading font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-magenta to-neon-cyan">
              إحصائيات أداء الاستراتيجيات
            </h2>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-terminal bg-neon-red/20 border border-neon-red/50 text-neon-red hover:bg-neon-red/30 transition-all duration-300"
            >
              ✕
            </button>
          </div>

          {/* حالة التحميل */}
          {loading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-neon-cyan border-t-transparent"></div>
              <p className="text-neon-cyan mt-4 font-trading">جاري تحميل الإحصائيات...</p>
            </div>
          )}

          {/* حالة الخطأ */}
          {error && (
            <div className="p-4 bg-neon-red/10 border border-neon-red/50 rounded-terminal text-neon-red">
              <p className="font-trading">{error}</p>
              <button
                onClick={fetchStatistics}
                className="mt-3 px-4 py-2 bg-neon-red/20 border border-neon-red rounded-terminal hover:bg-neon-red/30 transition-all"
              >
                إعادة المحاولة
              </button>
            </div>
          )}

          {/* عرض الإحصائيات */}
          {!loading && !error && statistics.length > 0 && (
            <div className="space-y-6">
              {/* نظرة عامة */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 bg-glass-dark rounded-terminal border border-neon-cyan/30">
                  <div className="text-sm text-neon-cyan/70 mb-1">إجمالي الاستراتيجيات</div>
                  <div className="text-3xl font-trading font-bold text-neon-cyan">
                    {statistics.length}
                  </div>
                </div>
                <div className="p-4 bg-glass-dark rounded-terminal border border-neon-green/30">
                  <div className="text-sm text-neon-cyan/70 mb-1">إجمالي التحليلات</div>
                  <div className="text-3xl font-trading font-bold text-neon-green">
                    {statistics.reduce((sum, s) => sum + s.total_analyses, 0)}
                  </div>
                </div>
                <div className="p-4 bg-glass-dark rounded-terminal border border-neon-yellow/30">
                  <div className="text-sm text-neon-cyan/70 mb-1">معدل النجاح العام</div>
                  <div className="text-3xl font-trading font-bold text-neon-yellow">
                    {statistics.length > 0
                      ? ((statistics.reduce((sum, s) => sum + s.win_rate, 0) / statistics.length).toFixed(1))
                      : 0}%
                  </div>
                </div>
                <div className="p-4 bg-glass-dark rounded-terminal border border-neon-magenta/30">
                  <div className="text-sm text-neon-cyan/70 mb-1">قيد الانتظار</div>
                  <div className="text-3xl font-trading font-bold text-neon-magenta">
                    {statistics.reduce((sum, s) => sum + s.total_pending, 0)}
                  </div>
                </div>
              </div>

              {/* جدول الإحصائيات */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neon-cyan/30">
                      <th className="text-right p-3 text-neon-cyan font-trading">الاستراتيجية</th>
                      <th className="text-center p-3 text-neon-cyan font-trading">الإطار الزمني</th>
                      <th className="text-center p-3 text-neon-cyan font-trading">التحليلات</th>
                      <th className="text-center p-3 text-neon-green font-trading">نجاح</th>
                      <th className="text-center p-3 text-neon-red font-trading">خسارة</th>
                      <th className="text-center p-3 text-neon-yellow font-trading">معدل النجاح</th>
                      <th className="text-center p-3 text-neon-magenta font-trading">متوسط الربح/الخسارة</th>
                    </tr>
                  </thead>
                  <tbody>
                    {statistics.map((stat, index) => (
                      <tr
                        key={index}
                        className="border-b border-glass-border hover:bg-glass-dark/50 transition-colors"
                      >
                        <td className="p-3 text-neon-cyan font-trading">
                          {stat.strategy_name}
                        </td>
                        <td className="p-3 text-center">
                          <span className="px-2 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded text-neon-cyan text-sm font-trading">
                            {stat.strategy_timeframe}
                          </span>
                        </td>
                        <td className="p-3 text-center text-neon-cyan font-trading font-bold">
                          {stat.total_analyses}
                        </td>
                        <td className="p-3 text-center text-neon-green font-trading font-bold">
                          {stat.total_wins}
                        </td>
                        <td className="p-3 text-center text-neon-red font-trading font-bold">
                          {stat.total_losses}
                        </td>
                        <td className="p-3 text-center">
                          <div className={`inline-block px-3 py-1 rounded-terminal border ${getWinRateBg(stat.win_rate)}`}>
                            <span className={`font-trading font-bold ${getWinRateColor(stat.win_rate)}`}>
                              {stat.win_rate.toFixed(1)}%
                            </span>
                          </div>
                        </td>
                        <td className="p-3 text-center">
                          <span className={`font-trading font-bold ${stat.average_profit_loss >= 0 ? 'text-neon-green' : 'text-neon-red'}`}>
                            {stat.average_profit_loss >= 0 ? '+' : ''}{stat.average_profit_loss.toFixed(2)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ملاحظة */}
              <div className="p-4 bg-glass-dark rounded-terminal border border-neon-cyan/30">
                <p className="text-neon-cyan/80 text-sm font-trading">
                  <strong className="text-neon-cyan">ملاحظة:</strong> يتم تحديث الإحصائيات تلقائياً بعد كل تحليل. 
                  معدل النجاح يُحسب على أساس التحليلات المكتملة فقط (نجاح أو خسارة).
                </p>
              </div>
            </div>
          )}

          {/* لا توجد بيانات */}
          {!loading && !error && statistics.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-neon-cyan text-xl font-trading">
                لا توجد إحصائيات متاحة بعد
              </p>
              <p className="text-neon-cyan/60 mt-2 font-trading">
                سيتم عرض الإحصائيات بعد إجراء تحليلات باستخدام الاستراتيجيات
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
