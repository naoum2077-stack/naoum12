// Edge Function لجلب بيانات العملات من Twelve Data API
Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        // استخراج المعاملات من الطلب
        const requestData = await req.json();
        const { symbols, timeframe = '1h', outputsize = 100 } = requestData;

        // التحقق من صحة المعاملات
        if (!symbols || !Array.isArray(symbols) || symbols.length === 0) {
            throw new Error('مطلوب تحديد رموز العملات (symbols)');
        }

        // الأطر الزمنية المدعومة
        const supportedTimeframes = ['1m', '5m', '15m', '1h', '4h', '1d'];
        if (!supportedTimeframes.includes(timeframe)) {
            throw new Error(`الإطار الزمني غير مدعوم. الأطر المدعومة: ${supportedTimeframes.join(', ')}`);
        }

        // مفتاح API
        const apiKey = 'ea7953de0b25472a897cb74127930fa0';
        
        // مجموعة لتخزين البيانات
        const forexData = [];
        const errors = [];

        // جلب البيانات لكل رمز
        for (const symbol of symbols) {
            try {
                // بناء URL للـ API
                const apiUrl = `https://api.twelvedata.com/time_series?symbol=${encodeURIComponent(symbol)}&interval=${timeframe}&outputsize=${outputsize}&apikey=${apiKey}`;
                
                // إرسال طلب GET للـ API
                const response = await fetch(apiUrl);
                
                if (!response.ok) {
                    throw new Error(`خطأ في API: ${response.status} ${response.statusText}`);
                }

                const data = await response.json();

                // التحقق من وجود خطأ في الاستجابة
                if (data.status === 'error' || data.message) {
                    throw new Error(data.message || 'خطأ غير معروف من API');
                }

                // التحقق من وجود البيانات
                if (!data.values || !Array.isArray(data.values)) {
                    throw new Error('لا توجد بيانات متاحة لهذا الرمز');
                }

                // تنسيق البيانات
                const formattedData = {
                    symbol: symbol,
                    timeframe: timeframe,
                    meta: {
                        symbol: data.meta?.symbol || symbol,
                        interval: data.meta?.interval || timeframe,
                        currency: data.meta?.currency || 'USD',
                        exchange: data.meta?.exchange || 'Forex',
                        mic_code: data.meta?.mic_code || 'FX',
                        timezone: data.meta?.timezone || 'UTC'
                    },
                    data: data.values.map((candle: any) => ({
                        datetime: candle.datetime,
                        open: parseFloat(candle.open),
                        high: parseFloat(candle.high),
                        low: parseFloat(candle.low),
                        close: parseFloat(candle.close),
                        volume: candle.volume ? parseInt(candle.volume) : 0
                    }))
                };

                forexData.push(formattedData);

            } catch (symbolError) {
                errors.push({
                    symbol: symbol,
                    error: symbolError.message
                });
            }
        }

        // إعداد الاستجابة
        const result = {
            success: true,
            data: {
                forex_data: forexData,
                summary: {
                    total_symbols: symbols.length,
                    successful_requests: forexData.length,
                    failed_requests: errors.length,
                    timeframe: timeframe,
                    outputsize: outputsize
                }
            },
            timestamp: new Date().toISOString(),
            api_source: 'Twelve Data'
        };

        // إضافة الأخطاء إذا وجدت
        if (errors.length > 0) {
            result.data.errors = errors;
            result.success = false;
        }

        // إرجاع الاستجابة الناجحة
        return new Response(JSON.stringify(result), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        // معالجة الأخطاء العامة
        const errorResponse = {
            success: false,
            error: {
                code: 'FUNCTION_ERROR',
                message: error.message,
                details: 'خطأ في معالجة طلب جلب بيانات العملات'
            },
            timestamp: new Date().toISOString()
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});