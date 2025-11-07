import React from 'react'

interface AdvancedIndicatorsProps {
  indicators: any
  pair: string
}

const AdvancedIndicators: React.FC<AdvancedIndicatorsProps> = ({ indicators, pair }) => {
  if (!indicators) return null

  const renderIndicatorCard = (title: string, value: any, signal: string, color: string) => (
    <div className={`bg-glass-light rounded-lg p-4 border border-${color}/30`}>
      <div className="text-xs text-white/70 mb-1">{title}</div>
      <div className={`text-lg font-bold text-${color} mb-1`}>
        {typeof value === 'number' ? value.toFixed(2) : value}
      </div>
      <div className={`text-xs px-2 py-1 rounded-full ${
        signal === 'BUY' || signal === 'BULLISH' || signal === 'STRONG_BUY' ? 'bg-success/20 text-success' :
        signal === 'SELL' || signal === 'BEARISH' || signal === 'STRONG_SELL' ? 'bg-danger/20 text-danger' :
        signal === 'OVERSOLD' ? 'bg-success/20 text-success' :
        signal === 'OVERBOUGHT' ? 'bg-danger/20 text-danger' :
        'bg-warning/20 text-warning'
      }`}>
        {signal}
      </div>
    </div>
  )

  return (
    <div className="bg-gradient-ai rounded-glass p-6 border border-ai-primary/30 mb-6">
      <h3 className="text-xl font-bold text-white mb-4 text-right flex items-center justify-end">
        <span className="mr-2">📊 المؤشرات التقنية المتقدمة - {pair}</span>
        <div className="w-3 h-3 bg-accent-cyan rounded-full animate-pulse ml-2"></div>
      </h3>
      
      {/* Basic Indicators */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-cyber-blue mb-3 text-right">المؤشرات الأساسية</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {indicators.rsi && renderIndicatorCard('RSI', indicators.rsi.value, indicators.rsi.signal, 'cyber-blue')}
          {indicators.macd && renderIndicatorCard('MACD', indicators.macd.macd, indicators.macd.signal || 'NEUTRAL', 'primary')}
          {indicators.ema12 && renderIndicatorCard('EMA 12', indicators.ema12, indicators.ema12 > indicators.ema26 ? 'BULLISH' : 'BEARISH', 'accent-cyan')}
          {indicators.sma20 && renderIndicatorCard('SMA 20', indicators.sma20, 'NEUTRAL', 'white')}
        </div>
      </div>

      {/* Advanced Oscillators */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-primary mb-3 text-right">مذبذبات متقدمة</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {indicators.adx && renderIndicatorCard('ADX', indicators.adx.adx, indicators.adx.signal || 'NEUTRAL', 'success')}
          {indicators.stochasticRSI && renderIndicatorCard('Stoch RSI', indicators.stochasticRSI.value, indicators.stochasticRSI.signal, 'warning')}
          {indicators.williamsR && renderIndicatorCard('Williams %R', indicators.williamsR.value, indicators.williamsR.signal, 'danger')}
          {indicators.cci && renderIndicatorCard('CCI', indicators.cci.value, indicators.cci.signal, 'accent-purple')}
        </div>
      </div>

      {/* Volume & Volatility */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-accent-purple mb-3 text-right">الحجم والتذبذب</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {indicators.atr && renderIndicatorCard('ATR', indicators.atr.value, indicators.atr.signal || 'NEUTRAL', 'ai-primary')}
          {indicators.obv && renderIndicatorCard('OBV', indicators.obv.value, indicators.obv.signal || 'NEUTRAL', 'cyber-dark')}
          {indicators.vwap && renderIndicatorCard('VWAP', indicators.vwap.value, indicators.vwap.signal || 'NEUTRAL', 'accent-neon')}
        </div>
      </div>

      {/* Complex Indicators */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-accent-neon mb-3 text-right">مؤشرات معقدة</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Bollinger Bands */}
          {indicators.bollingerBands && (
            <div className="bg-glass-cyber rounded-lg p-4 border border-cyber-blue/30">
              <div className="text-sm text-white/70 mb-2">Bollinger Bands</div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>العلوي:</span>
                  <span className="text-danger font-bold">{indicators.bollingerBands.upper.toFixed(5)}</span>
                </div>
                <div className="flex justify-between">
                  <span>الوسط:</span>
                  <span className="text-warning font-bold">{indicators.bollingerBands.middle.toFixed(5)}</span>
                </div>
                <div className="flex justify-between">
                  <span>السفلي:</span>
                  <span className="text-success font-bold">{indicators.bollingerBands.lower.toFixed(5)}</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Ichimoku Cloud */}
          {indicators.ichimokuCloud && (
            <div className="bg-glass-purple rounded-lg p-4 border border-primary/30">
              <div className="text-sm text-white/70 mb-2">Ichimoku Cloud</div>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span>Tenkan:</span>
                  <span className="text-cyber-blue font-bold">{indicators.ichimokuCloud.tenkanSen.toFixed(5)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Kijun:</span>
                  <span className="text-primary font-bold">{indicators.ichimokuCloud.kijunSen.toFixed(5)}</span>
                </div>
                <div className="flex justify-between">
                  <span>الإشارة:</span>
                  <span className={`font-bold ${
                    indicators.ichimokuCloud.signal === 'BULLISH' ? 'text-success' :
                    indicators.ichimokuCloud.signal === 'BEARISH' ? 'text-danger' : 'text-warning'
                  }`}>
                    {indicators.ichimokuCloud.signal}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Custom Indicator */}
      {indicators.customAI && (
        <div className="bg-gradient-cyber rounded-lg p-6 border border-ai-accent/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-ai opacity-20"></div>
          <div className="relative z-10">
            <h4 className="text-lg font-semibold text-ai-accent mb-3 text-right flex items-center justify-end">
              <span className="mr-2">🧠 مؤشر الذكاء الاصطناعي المخصص</span>
              <div className="w-3 h-3 bg-ai-accent rounded-full animate-ai-pulse ml-2"></div>
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-glass-light rounded-lg p-3 text-center">
                <div className="text-xs text-white/70 mb-1">نقاط AI</div>
                <div className={`text-2xl font-bold ${
                  indicators.customAI.score >= 70 ? 'text-success' :
                  indicators.customAI.score >= 30 ? 'text-warning' : 'text-danger'
                }`}>
                  {indicators.customAI.score.toFixed(1)}
                </div>
              </div>
              <div className="bg-glass-light rounded-lg p-3 text-center">
                <div className="text-xs text-white/70 mb-1">إشارة AI</div>
                <div className={`text-sm font-bold ${
                  indicators.customAI.signal.includes('BUY') ? 'text-success' :
                  indicators.customAI.signal.includes('SELL') ? 'text-danger' : 'text-warning'
                }`}>
                  {indicators.customAI.signal}
                </div>
              </div>
              <div className="bg-glass-light rounded-lg p-3 text-center">
                <div className="text-xs text-white/70 mb-1">مستوى الثقة</div>
                <div className="text-lg font-bold text-ai-primary">
                  {indicators.customAI.confidence.toFixed(1)}%
                </div>
              </div>
              <div className="bg-glass-light rounded-lg p-3 text-center">
                <div className="text-xs text-white/70 mb-1">عوامل AI</div>
                <div className="text-xs text-white/90">
                  {Object.keys(indicators.customAI.factors).length} عوامل
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdvancedIndicators