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
        const requestData = await req.json();
        const { 
            strategy_name,
            strategy_timeframe,
            pair_symbol,
            recommendation,
            confidence_score,
            accuracy_percentage,
            entry_point,
            stop_loss,
            take_profit,
            risk_level,
            market_conditions
        } = requestData;

        // التحقق من المدخلات
        if (!strategy_name || !strategy_timeframe || !pair_symbol || !recommendation) {
            throw new Error('البيانات المطلوبة مفقودة');
        }

        // إنشاء اتصال Supabase
        const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
        const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
        
        if (!supabaseUrl || !supabaseKey) {
            throw new Error('معلومات Supabase غير متوفرة');
        }

        const supabase = createClient(supabaseUrl, supabaseKey);

        // إدراج سجل الأداء
        const { data, error } = await supabase
            .from('strategy_performance')
            .insert({
                strategy_name,
                strategy_timeframe,
                pair_symbol,
                recommendation,
                confidence_score,
                accuracy_percentage,
                entry_point,
                stop_loss,
                take_profit,
                risk_level,
                market_conditions: market_conditions || {},
                actual_outcome: 'PENDING', // سيتم تحديثه لاحقاً
                analysis_timestamp: new Date().toISOString()
            })
            .select()
            .single();

        if (error) {
            console.error('خطأ في حفظ البيانات:', error);
            throw new Error(`فشل في حفظ الأداء: ${error.message}`);
        }

        return new Response(
            JSON.stringify({ 
                success: true,
                data: data,
                message: 'تم تسجيل أداء الاستراتيجية بنجاح'
            }),
            {
                headers: { ...corsHeaders, 'Content-Type': 'application/json' },
                status: 200
            }
        );

    } catch (error) {
        console.error('خطأ في تسجيل الأداء:', error);

        return new Response(
            JSON.stringify({
                error: {
                    code: 'RECORD_PERFORMANCE_ERROR',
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
