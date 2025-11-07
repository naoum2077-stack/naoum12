// أنواع البيانات للمؤشرات التقنية
export interface IndicatorValue {
  value: number
  signal: string
  histogram?: number
}

export interface BollingerBands {
  upper: number
  middle: number
  lower: number
}

export interface Stochastic {
  k: number
  d: number
  signal: string
}

export interface SupportResistance {
  support: number
  resistance: number
  signal: string
}

export interface TechnicalIndicators {
  rsi?: IndicatorValue
  macd?: IndicatorValue
  ema20?: IndicatorValue
  sma20?: IndicatorValue
  bollinger_bands?: BollingerBands
  stochastic?: Stochastic
  williams_r?: IndicatorValue
  cci?: IndicatorValue
  atr?: IndicatorValue
  mfi?: IndicatorValue
  adx?: IndicatorValue
  parabolic_sar?: IndicatorValue
  support_resistance?: SupportResistance
  [key: string]: IndicatorValue | BollingerBands | Stochastic | SupportResistance | undefined
}

// نوع الاستراتيجية
export interface TradingStrategy {
  name: string
  description: string
  indicators: string[]
  riskLevel: string
  profitTarget: string
  stopLoss: string
  holdTime: string
}

// نوع نتيجة التحليل المحسن
export interface EnhancedAnalysisResult {
  pair_symbol: string
  current_price: number
  recommendation: string
  confidence_score: number
  quality_score: number
  support_level: number
  resistance_level: number
  reasoning: string
  indicators: TechnicalIndicators | null
  signal_count: { buy: number; sell: number; total: number }
  timestamp: string
  error?: string
}

// أنواع بيانات التداول
export interface TradeData {
  id: string
  pair: string
  type: 'BUY' | 'SELL'
  entry_price: number
  exit_price?: number
  quantity: number
  profit_loss?: number
  status: 'OPEN' | 'CLOSED'
  timestamp: string
  strategy: string
}

// خصائص مكونات التحليل
export interface AnalysisProgressProps {
  isActive: boolean
  currentStep: number
  totalSteps: number
  stepNames: string[]
}

export interface StrategyDisplayProps {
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

export interface RecommendationPanelProps {
  analysis: EnhancedAnalysisResult
  isLoading: boolean
  isCountdownActive?: boolean
}

export interface GeminiAnalysisProps {
  geminiDetails: any
  pairSymbol: string
}