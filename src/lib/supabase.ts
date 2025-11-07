import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://dmhyzeogglcxamuulzav.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtaHl6ZW9nZ2xjeGFtdXVsemF2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5OTE5NDcsImV4cCI6MjA3NzU2Nzk0N30.XaXcecj6YXkBRyZw01bHLzkvfUmHVgl1gwm0l6MVwUk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types for our data
export interface AnalysisResult {
  id: string
  pair_symbol: string
  current_price: number
  trend_direction: 'UP' | 'DOWN' | 'SIDEWAYS'
  recommendation: 'BUY' | 'SELL'
  confidence_score: number
  support_level: number
  resistance_level: number
  reasoning: string
  timestamp: string
  market_status: 'OPEN' | 'CLOSED'
}

export interface TradeResult {
  id: string
  analysis_id: string
  trade_type: 'BUY' | 'SELL'
  outcome: 'WIN' | 'LOSS'
  profit_loss: number
  executed_at: string
}