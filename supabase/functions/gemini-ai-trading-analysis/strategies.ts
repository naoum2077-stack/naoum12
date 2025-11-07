// نظام إدارة الاستراتيجيات المخصصة لمنصة OTC Pulse

export interface Strategy {
    name: string;
    timeframe: string;
    description: string;
    primaryIndicators: string[];
    riskLevel: string;
    avgHoldingTime: string;
    riskPerTrade: number;
    winRateTarget: number;
    riskRewardRatio: string;
    suitableFor: string[];
    exitRules: string[];
}

export const STRATEGIES: Record<string, Strategy> = {
    'M1': {
        name: 'استراتيجية M1: سكالبينغ فوري',
        timeframe: '1m',
        description: 'سكالبينغ فوري مدعوم بالمؤشرات للمتداولين الخبراء',
        primaryIndicators: ['Bollinger Bands (20,2)', 'EMA 9/21', 'Stochastic RSI'],
        riskLevel: 'عالي جداً',
        avgHoldingTime: '2-8 دقائق',
        riskPerTrade: 0.5, // 0.5%
        winRateTarget: 65,
        riskRewardRatio: '1:1 - 1:1.5',
        suitableFor: ['محترفين', 'روبوتات تداول', 'سكالبينغ سريع'],
        exitRules: [
            'هدف 5-10 نقاط',
            'وقف خسارة محكم 5-10 نقاط',
            'الخروج عند فقدان شرط الاتجاه',
            'الخروج عند ضعف الزخم'
        ]
    },
    'M5': {
        name: 'استراتيجية M5: سكالبينغ متوازن',
        timeframe: '5m',
        description: 'سكالبينغ منضبط مع توازن بين السرعة والاستقرار',
        primaryIndicators: ['EMA 12/26', 'MACD (12,26,9)', 'RSI 14'],
        riskLevel: 'عالي',
        avgHoldingTime: '10-30 دقيقة',
        riskPerTrade: 0.7, // 0.7%
        winRateTarget: 60,
        riskRewardRatio: '1:2',
        suitableFor: ['متوسط-متقدم', 'سكالبينغ قصير المدى', 'Day Trading سريع'],
        exitRules: [
            'هدف 1R و1.5R',
            'وقف خسارة 10-15 نقطة',
            'الخروج عند فقدان الزخم MACD',
            'نقل الوقف للتعادل عند 1R'
        ]
    },
    'M15': {
        name: 'استراتيجية M15: Day Trading متوازن',
        timeframe: '15m',
        description: 'تداول يومي تقليدي متوازن للمبتدئين والمتوسطين',
        primaryIndicators: ['EMA 20/50', 'RSI 14', 'Bollinger Bands (20,2)', 'Volume'],
        riskLevel: 'متوسط',
        avgHoldingTime: '30-120 دقيقة',
        riskPerTrade: 1.0, // 1%
        winRateTarget: 55,
        riskRewardRatio: '1:2',
        suitableFor: ['مبتدئ-متوسط', 'Day Trading', 'تداول يومي تقليدي'],
        exitRules: [
            'أهداف متدرجة عند R1 ثم R2',
            'وقف خسارة 20-30 نقطة',
            'نقل الوقف للتعادل عند الهدف الأول',
            'خروج جزئي عند منتصف BB'
        ]
    },
    'H1': {
        name: 'استراتيجية H1: Swing Trading قصير المدى',
        timeframe: '1h',
        description: 'تداول على الاتجاه اليومي باستخدام EMA و Fibonacci',
        primaryIndicators: ['EMA 50/200', 'Fibonacci Retracements', 'ADX 14'],
        riskLevel: 'متوسط-منخفض',
        avgHoldingTime: '2-6 ساعات',
        riskPerTrade: 1.5, // 1.5%
        winRateTarget: 50,
        riskRewardRatio: '1:2',
        suitableFor: ['مبتدئ-متوسط', 'Swing Trading قصير', 'Day Trading'],
        exitRules: [
            'هدف أول R1 ثم امتداد R2',
            'وقف أسفل/أعلى منطقة الدعم/المقاومة',
            'تحريك الوقف للتعادل عند R1',
            'وقف ديناميكي بحسب EMA50'
        ]
    },
    'H4': {
        name: 'استراتيجية H4: Swing Trading متقدم',
        timeframe: '4h',
        description: 'Swing Trading باستخدام Ichimoku وPivot Points',
        primaryIndicators: ['Ichimoku Cloud', 'Pivot Points (Daily/Weekly)', 'Williams %R 14'],
        riskLevel: 'منخفض',
        avgHoldingTime: '12-48 ساعة (2-5 أيام)',
        riskPerTrade: 2.0, // 2%
        winRateTarget: 45,
        riskRewardRatio: '1:2 - 1:3',
        suitableFor: ['جميع المستويات', 'Swing Trading', 'Position Trading قصير'],
        exitRules: [
            'أهداف تدريجية عند S1/R1 ثم S2/R2',
            'وقف خسارة 60-100 نقطة',
            'نقل الوقف للتعادل بعد TP1',
            'Trailing stop خلف قيع/قمم H4'
        ]
    },
    'D1': {
        name: 'استراتيجية D1: Position Trading',
        timeframe: '1d',
        description: 'تداول المراكز طويلة الأجل باستخدام EMA وأنماط الشموع',
        primaryIndicators: ['EMA 100/200', 'أنماط الشموع', 'تحليل الحجم'],
        riskLevel: 'منخفض جداً',
        avgHoldingTime: '3-14 يوم (1-4 أسابيع)',
        riskPerTrade: 2.5, // 2.5%
        winRateTarget: 40,
        riskRewardRatio: '1:2 - 1:3',
        suitableFor: ['مبتدئ', 'Position Trading', 'استثمار'],
        exitRules: [
            'نصف إغلاق عند R1',
            'وقف خسارة 100-200 نقطة',
            'تحريك الوقف لمناطق S/R جديدة',
            'وقف زمني بعد 10 أيام دون تقدم'
        ]
    }
};

// دالة اختيار الاستراتيجية المناسبة بناءً على الإطار الزمني
export function selectStrategyForTimeframe(timeframe: string): Strategy {
    // تطبيع الإطار الزمني
    const normalizedTimeframe = normalizeTimeframe(timeframe);
    
    // خريطة الإطار الزمني للاستراتيجية
    const timeframeToStrategy: Record<string, string> = {
        '1min': 'M1',
        '5min': 'M5',
        '15min': 'M15',
        '1h': 'H1',
        '4h': 'H4',
        '1day': 'D1'
    };
    
    const strategyKey = timeframeToStrategy[normalizedTimeframe];
    
    if (!strategyKey || !STRATEGIES[strategyKey]) {
        // استخدام استراتيجية افتراضية (H1) إذا لم يتم العثور على تطابق
        console.warn(`لم يتم العثور على استراتيجية للإطار الزمني: ${timeframe}. استخدام H1 كافتراضي.`);
        return STRATEGIES['H1'];
    }
    
    return STRATEGIES[strategyKey];
}

// تطبيع تنسيق الإطار الزمني
function normalizeTimeframe(timeframe: string): string {
    const formatMap: Record<string, string> = {
        '1m': '1min',
        '5m': '5min',
        '15m': '15min',
        '1h': '1h',
        '4h': '4h',
        '1d': '1day',
        '1day': '1day',
        '1min': '1min',
        '5min': '5min',
        '15min': '15min'
    };
    
    return formatMap[timeframe.toLowerCase()] || timeframe;
}

// دالة تطبيق منطق الاستراتيجية على المؤشرات
export function applyStrategyLogic(
    strategyKey: string,
    indicators: any,
    currentPrice: number,
    historicalData: any[]
): {
    entryPoint: number;
    stopLoss: number;
    takeProfit: number;
    reasoning: string[];
    signals: string[];
} {
    const strategy = STRATEGIES[strategyKey];
    
    if (!strategy) {
        throw new Error(`استراتيجية غير موجودة: ${strategyKey}`);
    }
    
    // تطبيق منطق الاستراتيجية بناءً على المؤشرات
    switch (strategyKey) {
        case 'M1':
            return applyM1Strategy(indicators, currentPrice, historicalData);
        case 'M5':
            return applyM5Strategy(indicators, currentPrice, historicalData);
        case 'M15':
            return applyM15Strategy(indicators, currentPrice, historicalData);
        case 'H1':
            return applyH1Strategy(indicators, currentPrice, historicalData);
        case 'H4':
            return applyH4Strategy(indicators, currentPrice, historicalData);
        case 'D1':
            return applyD1Strategy(indicators, currentPrice, historicalData);
        default:
            return applyH1Strategy(indicators, currentPrice, historicalData);
    }
}

// استراتيجية M1: Bollinger Bands + EMA + Stochastic RSI
function applyM1Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    // فحص Bollinger Bands
    const bbLower = indicators.bollinger_bands?.lower || currentPrice * 0.99;
    const bbUpper = indicators.bollinger_bands?.upper || currentPrice * 1.01;
    
    // فحص EMA
    const ema9 = indicators.ema_9 || currentPrice;
    const ema21 = indicators.ema_21 || currentPrice;
    
    // فحص Stochastic RSI
    const stochRSI = indicators.stochastic_rsi || 50;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // منطق الشراء
    if (ema9 > ema21 && currentPrice <= bbLower && stochRSI < 20) {
        signals.push('إشارة شراء قوية');
        reasoning.push('EMA9 أعلى من EMA21 (اتجاه صاعد)');
        reasoning.push('السعر عند الحد السفلي لـ Bollinger Bands');
        reasoning.push('Stochastic RSI في منطقة تشبع بيعي');
        
        entryPoint = currentPrice;
        stopLoss = bbLower - (currentPrice * 0.001); // 10 نقاط
        takeProfit = currentPrice + (currentPrice * 0.001); // 10 نقاط
    }
    // منطق البيع
    else if (ema9 < ema21 && currentPrice >= bbUpper && stochRSI > 80) {
        signals.push('إشارة بيع قوية');
        reasoning.push('EMA9 أسفل من EMA21 (اتجاه هابط)');
        reasoning.push('السعر عند الحد العلوي لـ Bollinger Bands');
        reasoning.push('Stochastic RSI في منطقة تشبع شرائي');
        
        entryPoint = currentPrice;
        stopLoss = bbUpper + (currentPrice * 0.001); // 10 نقاط
        takeProfit = currentPrice - (currentPrice * 0.001); // 10 نقاط
    }
    // محايد
    else {
        signals.push('محايد - انتظار تأكيد');
        reasoning.push('الشروط غير مكتملة للدخول');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.99;
        takeProfit = currentPrice * 1.01;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}

// استراتيجية M5: EMA + MACD + RSI
function applyM5Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    const ema12 = indicators.ema_12 || currentPrice;
    const ema26 = indicators.ema_26 || currentPrice;
    const macd = indicators.macd?.histogram || 0;
    const rsi = indicators.rsi || 50;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // إشارة شراء
    if (ema12 > ema26 && macd > 0 && rsi > 40 && rsi < 60) {
        signals.push('إشارة شراء');
        reasoning.push('EMA12 أعلى من EMA26 (اتجاه صاعد)');
        reasoning.push('MACD هستوجرام إيجابي');
        reasoning.push('RSI في منطقة فعّالة (40-60)');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice - (currentPrice * 0.0015); // 15 نقطة
        takeProfit = currentPrice + (currentPrice * 0.003); // 30 نقاط (1:2)
    }
    // إشارة بيع
    else if (ema12 < ema26 && macd < 0 && rsi > 40 && rsi < 60) {
        signals.push('إشارة بيع');
        reasoning.push('EMA12 أسفل من EMA26 (اتجاه هابط)');
        reasoning.push('MACD هستوجرام سلبي');
        reasoning.push('RSI في منطقة فعّالة');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice + (currentPrice * 0.0015);
        takeProfit = currentPrice - (currentPrice * 0.003);
    }
    else {
        signals.push('محايد');
        reasoning.push('انتظار تطابق أفضل للمؤشرات');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.985;
        takeProfit = currentPrice * 1.03;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}

// استراتيجية M15: EMA + RSI + Bollinger + Volume
function applyM15Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    const ema20 = indicators.ema_20 || currentPrice;
    const ema50 = indicators.ema_50 || currentPrice;
    const rsi = indicators.rsi || 50;
    const bbLower = indicators.bollinger_bands?.lower || currentPrice * 0.98;
    const bbUpper = indicators.bollinger_bands?.upper || currentPrice * 1.02;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // شراء ارتدادي
    if (ema20 > ema50 && rsi > 40 && rsi < 60 && currentPrice <= ema20) {
        signals.push('شراء ارتدادي');
        reasoning.push('اتجاه صاعد (EMA20 > EMA50)');
        reasoning.push('RSI في منطقة فعّالة');
        reasoning.push('ارتداد إلى EMA20');
        
        entryPoint = currentPrice;
        stopLoss = bbLower;
        takeProfit = bbUpper;
    }
    // بيع ارتدادي
    else if (ema20 < ema50 && rsi > 40 && rsi < 60 && currentPrice >= ema20) {
        signals.push('بيع ارتدادي');
        reasoning.push('اتجاه هابط (EMA20 < EMA50)');
        reasoning.push('RSI في منطقة فعّالة');
        reasoning.push('ارتداد إلى EMA20');
        
        entryPoint = currentPrice;
        stopLoss = bbUpper;
        takeProfit = bbLower;
    }
    else {
        signals.push('محايد');
        reasoning.push('انتظار فرصة ارتداد أفضل');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.97;
        takeProfit = currentPrice * 1.03;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}

// استراتيجية H1: EMA + Fibonacci + ADX
function applyH1Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    const ema50 = indicators.ema_50 || currentPrice;
    const ema200 = indicators.ema_200 || currentPrice;
    const adx = indicators.adx || 20;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // شراء على اتجاه صاعد
    if (ema50 > ema200 && adx >= 25 && currentPrice > ema50) {
        signals.push('شراء - اتجاه صاعد قوي');
        reasoning.push('اتجاه صاعد مؤكد (EMA50 > EMA200)');
        reasoning.push(`قوة اتجاه كافية (ADX: ${adx.toFixed(1)})`);
        reasoning.push('السعر فوق EMA50');
        
        entryPoint = currentPrice;
        stopLoss = ema50 - (currentPrice * 0.005); // 50 نقطة
        takeProfit = currentPrice + (currentPrice * 0.01); // 1:2
    }
    // بيع على اتجاه هابط
    else if (ema50 < ema200 && adx >= 25 && currentPrice < ema50) {
        signals.push('بيع - اتجاه هابط قوي');
        reasoning.push('اتجاه هابط مؤكد (EMA50 < EMA200)');
        reasoning.push(`قوة اتجاه كافية (ADX: ${adx.toFixed(1)})`);
        reasoning.push('السعر أسفل EMA50');
        
        entryPoint = currentPrice;
        stopLoss = ema50 + (currentPrice * 0.005);
        takeProfit = currentPrice - (currentPrice * 0.01);
    }
    else {
        signals.push('محايد');
        reasoning.push('اتجاه غير واضح أو قوة ضعيفة');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.95;
        takeProfit = currentPrice * 1.05;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}

// استراتيجية H4: Ichimoku + Pivot Points + Williams %R
function applyH4Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    // استخدام Support/Resistance كبديل للـ Pivot Points
    const support = indicators.support_level || currentPrice * 0.97;
    const resistance = indicators.resistance_level || currentPrice * 1.03;
    const williamsR = indicators.williams_r || -50;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // شراء عند الدعم
    if (currentPrice <= support * 1.01 && williamsR < -50) {
        signals.push('شراء - ارتداد من الدعم');
        reasoning.push('السعر قرب مستوى الدعم');
        reasoning.push('Williams %R يشير لتحرر من التشبع');
        
        entryPoint = support;
        stopLoss = support - (currentPrice * 0.01); // 100 نقطة
        takeProfit = resistance;
    }
    // بيع عند المقاومة
    else if (currentPrice >= resistance * 0.99 && williamsR > -50) {
        signals.push('بيع - ارتداد من المقاومة');
        reasoning.push('السعر قرب مستوى المقاومة');
        reasoning.push('Williams %R يشير للتشبع');
        
        entryPoint = resistance;
        stopLoss = resistance + (currentPrice * 0.01);
        takeProfit = support;
    }
    else {
        signals.push('محايد');
        reasoning.push('السعر في منتصف النطاق');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.93;
        takeProfit = currentPrice * 1.07;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}

// استراتيجية D1: EMA + أنماط الشموع + حجم
function applyD1Strategy(indicators: any, currentPrice: number, historicalData: any[]) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    
    const ema100 = indicators.ema_100 || currentPrice;
    const ema200 = indicators.ema_200 || currentPrice;
    
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;
    
    // شراء على اتجاه طويل الأجل
    if (ema100 > ema200 && currentPrice > ema100) {
        signals.push('شراء - اتجاه طويل الأجل صاعد');
        reasoning.push('اتجاه صاعد قوي (EMA100 > EMA200)');
        reasoning.push('السعر فوق EMA100');
        reasoning.push('مناسب للمراكز طويلة الأجل');
        
        entryPoint = currentPrice;
        stopLoss = ema100 - (currentPrice * 0.02); // 200 نقطة
        takeProfit = currentPrice + (currentPrice * 0.04); // 1:2
    }
    // بيع على اتجاه طويل الأجل
    else if (ema100 < ema200 && currentPrice < ema100) {
        signals.push('بيع - اتجاه طويل الأجل هابط');
        reasoning.push('اتجاه هابط قوي (EMA100 < EMA200)');
        reasoning.push('السعر أسفل EMA100');
        reasoning.push('مناسب للمراكز طويلة الأجل');
        
        entryPoint = currentPrice;
        stopLoss = ema100 + (currentPrice * 0.02);
        takeProfit = currentPrice - (currentPrice * 0.04);
    }
    else {
        signals.push('محايد - تماسك');
        reasoning.push('السوق في مرحلة تماسك');
        reasoning.push('انتظار اتجاه واضح');
        
        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.9;
        takeProfit = currentPrice * 1.1;
    }
    
    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals
    };
}
