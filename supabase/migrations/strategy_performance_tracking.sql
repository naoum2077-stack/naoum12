-- إنشاء جدول لتتبع أداء الاستراتيجيات
CREATE TABLE IF NOT EXISTS strategy_performance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    strategy_name TEXT NOT NULL,
    strategy_timeframe TEXT NOT NULL,
    pair_symbol TEXT NOT NULL,
    analysis_timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    recommendation TEXT NOT NULL,
    confidence_score INTEGER NOT NULL,
    accuracy_percentage INTEGER NOT NULL,
    entry_point DECIMAL(10, 5),
    stop_loss DECIMAL(10, 5),
    take_profit DECIMAL(10, 5),
    actual_outcome TEXT, -- 'WIN', 'LOSS', 'PENDING', 'NEUTRAL'
    outcome_timestamp TIMESTAMPTZ,
    profit_loss_percentage DECIMAL(10, 2),
    market_conditions JSONB,
    risk_level TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- إنشاء فهرس للبحث السريع
CREATE INDEX IF NOT EXISTS idx_strategy_performance_name ON strategy_performance(strategy_name);
CREATE INDEX IF NOT EXISTS idx_strategy_performance_timeframe ON strategy_performance(strategy_timeframe);
CREATE INDEX IF NOT EXISTS idx_strategy_performance_pair ON strategy_performance(pair_symbol);
CREATE INDEX IF NOT EXISTS idx_strategy_performance_timestamp ON strategy_performance(analysis_timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_strategy_performance_outcome ON strategy_performance(actual_outcome);

-- إنشاء جدول للإحصائيات المجمعة
CREATE TABLE IF NOT EXISTS strategy_statistics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    strategy_name TEXT NOT NULL UNIQUE,
    strategy_timeframe TEXT NOT NULL,
    total_analyses INTEGER DEFAULT 0,
    total_wins INTEGER DEFAULT 0,
    total_losses INTEGER DEFAULT 0,
    total_pending INTEGER DEFAULT 0,
    win_rate DECIMAL(5, 2) DEFAULT 0.00,
    average_profit_loss DECIMAL(10, 2) DEFAULT 0.00,
    best_pair TEXT,
    best_pair_win_rate DECIMAL(5, 2) DEFAULT 0.00,
    last_updated TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- دالة لتحديث الإحصائيات تلقائياً
CREATE OR REPLACE FUNCTION update_strategy_statistics()
RETURNS TRIGGER AS $$
BEGIN
    -- تحديث أو إدراج الإحصائيات
    INSERT INTO strategy_statistics (
        strategy_name,
        strategy_timeframe,
        total_analyses,
        total_wins,
        total_losses,
        total_pending,
        win_rate,
        average_profit_loss,
        last_updated
    )
    SELECT 
        NEW.strategy_name,
        NEW.strategy_timeframe,
        COUNT(*) as total_analyses,
        COUNT(*) FILTER (WHERE actual_outcome = 'WIN') as total_wins,
        COUNT(*) FILTER (WHERE actual_outcome = 'LOSS') as total_losses,
        COUNT(*) FILTER (WHERE actual_outcome = 'PENDING' OR actual_outcome IS NULL) as total_pending,
        CASE 
            WHEN COUNT(*) FILTER (WHERE actual_outcome IN ('WIN', 'LOSS')) > 0 
            THEN ROUND(
                (COUNT(*) FILTER (WHERE actual_outcome = 'WIN')::DECIMAL / 
                 COUNT(*) FILTER (WHERE actual_outcome IN ('WIN', 'LOSS'))::DECIMAL) * 100, 
                2
            )
            ELSE 0
        END as win_rate,
        ROUND(AVG(profit_loss_percentage) FILTER (WHERE profit_loss_percentage IS NOT NULL), 2) as avg_pl,
        NOW() as last_updated
    FROM strategy_performance
    WHERE strategy_name = NEW.strategy_name
    GROUP BY strategy_name, strategy_timeframe
    ON CONFLICT (strategy_name) 
    DO UPDATE SET
        strategy_timeframe = EXCLUDED.strategy_timeframe,
        total_analyses = EXCLUDED.total_analyses,
        total_wins = EXCLUDED.total_wins,
        total_losses = EXCLUDED.total_losses,
        total_pending = EXCLUDED.total_pending,
        win_rate = EXCLUDED.win_rate,
        average_profit_loss = EXCLUDED.average_profit_loss,
        last_updated = NOW();
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- إنشاء Trigger
DROP TRIGGER IF EXISTS trigger_update_strategy_statistics ON strategy_performance;
CREATE TRIGGER trigger_update_strategy_statistics
    AFTER INSERT OR UPDATE ON strategy_performance
    FOR EACH ROW
    EXECUTE FUNCTION update_strategy_statistics();

-- منح الصلاحيات
ALTER TABLE strategy_performance ENABLE ROW LEVEL SECURITY;
ALTER TABLE strategy_statistics ENABLE ROW LEVEL SECURITY;

-- سياسة للقراءة العامة
CREATE POLICY "Enable read access for all users" ON strategy_performance
    FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON strategy_statistics
    FOR SELECT USING (true);

-- سياسة للكتابة من Edge Functions
CREATE POLICY "Enable insert for authenticated users" ON strategy_performance
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for authenticated users" ON strategy_performance
    FOR UPDATE USING (true);
