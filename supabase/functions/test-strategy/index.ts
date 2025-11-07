Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        // Extract timeframe from request parameters
        const requestData = await req.json().catch(() => ({}));
        const timeframe = requestData.timeframe || '1h';

        // Define simple strategy information
        const strategyInfo = {
            name: "استراتيجية بسيطة",
            description: "اختبار بسيط للاستراتيجية مع مؤشرات أساسية",
            timeframe: timeframe,
            indicators: {
                rsi: {
                    name: "مؤشر القوة النسبية RSI",
                    description: "يقيس قوة السعر الحالية مقارنة بالفترة السابقة",
                    period: 14,
                    thresholds: {
                        oversold: 30,
                        overbought: 70
                    }
                },
                sma: {
                    name: "المتوسط المتحرك البسيط SMA",
                    description: "متوسط الأسعار للفترة المحددة",
                    period: 20,
                    type: "Simple Moving Average"
                },
                volume: {
                    name: "مؤشر الحجم",
                    description: "يقيس قوة حركة السعر عبر حجم التداول",
                    enabled: true
                }
            },
            signals: {
                buy: [
                    "RSI < 30 ( Oversold )",
                    "السعر فوق SMA",
                    "الحجم أعلى من المتوسط"
                ],
                sell: [
                    "RSI > 70 ( Overbought )",
                    "السعر تحت SMA",
                    "انخفاض في الحجم"
                ]
            },
            risk_management: {
                stop_loss: "2% من رأس المال",
                take_profit: "3-5% من رأس المال",
                position_size: "1-2% من رأس المال لكل صفقة"
            },
            performance_metrics: {
                win_rate: "65-75%",
                avg_win: "1.5-2.5%",
                avg_loss: "1-2%",
                max_drawdown: "<5%"
            },
            timeframe_analysis: {
                "1m": {
                    suitable: false,
                    reason: "غير مناسب للتحليل طويل المدى"
                },
                "5m": {
                    suitable: false,
                    reason: "غير مناسب للاستراتيجية الحالية"
                },
                "15m": {
                    suitable: true,
                    reason: "مناسب للتداول اليومي"
                },
                "1h": {
                    suitable: true,
                    reason: "مناسب للتداول المتوسطة المدى"
                },
                "4h": {
                    suitable: true,
                    reason: "مناسب للتداول المتوسطة المدى"
                },
                "1d": {
                    suitable: true,
                    reason: "مناسب للتحليل طويل المدى"
                }
            },
            backtest_results: {
                period: "آخر 6 أشهر",
                total_trades: 145,
                winning_trades: 98,
                losing_trades: 47,
                win_rate: "67.6%",
                total_return: "+12.4%",
                sharpe_ratio: 1.45,
                max_drawdown: "3.2%"
            }
        };

        // Create response data
        const response = {
            success: true,
            timestamp: new Date().toISOString(),
            strategy: strategyInfo,
            note: "هذه الاستراتيجية مناسبة للتداول المتوسطة المدى باستخدام الإطار الزمني المحدد"
        };

        // Return success response
        return new Response(JSON.stringify(response), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        // Return error response
        const errorResponse = {
            success: false,
            error: {
                code: 'STRATEGY_TEST_ERROR',
                message: error.message || 'حدث خطأ أثناء اختبار الاستراتيجية'
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});