import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3'

Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        // إنشاء اتصال Supabase
        const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
        const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
        
        if (!supabaseUrl || !supabaseKey) {
            throw new Error('معلومات Supabase غير متوفرة');
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        // جلب جميع الإحصائيات
        const { data: statistics, error: statsError } = await supabase
            .from('strategy_statistics')
            .select('*')
            .order('win_rate', { ascending: false });

        if (statsError) {
            throw new Error(`فشل في جلب الإحصائيات: ${statsError.message}`);
        }

        // جلب آخر 10 تحليلات لكل استراتيجية
        const { data: recentAnalyses, error: analysesError } = await supabase
            .from('strategy_performance')
            .select('*')
            .order('analysis_timestamp', { ascending: false })
            .limit(50);

        if (analysesError) {
            console.warn('تحذير: فشل في جلب التحليلات الأخيرة:', analysesError);
        }

        // حساب أداء كل زوج عملات
        const { data: pairPerformance, error: pairError } = await supabase
            .from('strategy_performance')
            .select('pair_symbol, actual_outcome')
            .not('actual_outcome', 'is', null);

        if (pairError) {
            console.warn('تحذير: فشل في جلب أداء الأزواج:', pairError);
        }

        // معالجة أداء الأزواج
        const pairStats: Record<string, any> = {};
        if (pairPerformance) {
            pairPerformance.forEach(record => {
                if (!pairStats[record.pair_symbol]) {
                    pairStats[record.pair_symbol] = {
                        pair: record.pair_symbol,
                        total: 0,
                        wins: 0,
                        losses: 0,
                        win_rate: 0
                    };
                }
                pairStats[record.pair_symbol].total++;
                if (record.actual_outcome === 'WIN') {
                    pairStats[record.pair_symbol].wins++;
                } else if (record.actual_outcome === 'LOSS') {
                    pairStats[record.pair_symbol].losses++;
                }
            });

            // حساب نسبة النجاح
            Object.values(pairStats).forEach((stat: any) => {
                const completedTrades = stat.wins + stat.losses;
                if (completedTrades > 0) {
                    stat.win_rate = Number(((stat.wins / completedTrades) * 100).toFixed(2));
                }
            });
        }

        // ترتيب الأزواج حسب نسبة النجاح
        const topPairs = Object.values(pairStats)
            .sort((a: any, b: any) => b.win_rate - a.win_rate)
            .slice(0, 10);

        return new Response(
            JSON.stringify({
                success: true,
                data: {
                    strategies: statistics || [],
                    recent_analyses: recentAnalyses || [],
                    top_performing_pairs: topPairs,
                    total_strategies: statistics?.length || 0,
                    total_analyses: recentAnalyses?.length || 0,
                    overall_stats: {
                        total_wins: statistics?.reduce((sum, s) => sum + (s.total_wins || 0), 0) || 0,
                        total_losses: statistics?.reduce((sum, s) => sum + (s.total_losses || 0), 0) || 0,
                        average_win_rate: statistics && statistics.length > 0
                            ? Number((statistics.reduce((sum, s) => sum + (s.win_rate || 0), 0) / statistics.length).toFixed(2))
                            : 0
                    }
                },
                timestamp: new Date().toISOString()
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200
            }
        );

    } catch (error) {
        console.error('خطأ في جلب الإحصائيات:', error);

        return new Response(
            JSON.stringify({
                error: {
                    code: 'GET_STATISTICS_ERROR',
                    message: error.message
                }
            }),
            {
                status: 500,
                headers: { ...corsHeaders, 'Content-Type': 'application/json' }
            }
        );
    }
});
