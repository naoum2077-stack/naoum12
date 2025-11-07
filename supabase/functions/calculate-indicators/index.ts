// Edge Function لحساب المؤشرات الفنية المتقدمة وتطبيق منطق الاستراتيجيات

interface TechnicalIndicators {
    rsi: {
        value: number;
        signal: 'OVERBOUGHT' | 'OVERSOLD' | 'NEUTRAL';
        strength: number;
    };
    macd: {
        value: number;
        signal: number;
        histogram: number;
        trend: 'BULLISH' | 'BEARISH' | 'NEUTRAL';
    };
    moving_averages: {
        ema9: number;
        ema12: number;
        ema20: number;
        ema21: number;
        ema26: number;
        ema50: number;
        ema100: number;
        ema200: number;
        trend: 'STRONG_UPTREND' | 'UPTREND' | 'SIDEWAYS' | 'DOWNTREND' | 'STRONG_DOWNTREND';
    };
    bollinger_bands: {
        upper: number;
        middle: number;
        lower: number;
        position: 'ABOVE_UPPER' | 'MIDDLE' | 'BELOW_LOWER';
        squeeze: boolean;
    };
    support_resistance: {
        support: number;
        resistance: number;
        distance_to_support: string;
        distance_to_resistance: string;
    };
    volatility: {
        atr: number;
        level: 'LOW' | 'MEDIUM' | 'HIGH';
    };
    volume: {
        current: number;
        average: number;
        ratio: string;
        status: 'LOW' | 'NORMAL' | 'HIGH';
    };
    stochastic_rsi: {
        value: number;
        signal: 'OVERBOUGHT' | 'OVERSOLD' | 'NEUTRAL';
    };
    adx: {
        value: number;
        strength: 'WEAK_TREND' | 'MODERATE_TREND' | 'STRONG_TREND';
    };
    williams_r: {
        value: number;
        signal: 'OVERBOUGHT' | 'OVERSOLD' | 'NEUTRAL';
    };
}

interface StrategyResult {
    entryPoint: number;
    stopLoss: number;
    takeProfit: number;
    reasoning: string[];
    signals: string[];
    confidence: number;
}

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
            historicalData, 
            strategyType = 'AUTO',
            currentPrice = 0,
            indicators: existingIndicators = null
        } = requestData;

        if (!historicalData || !Array.isArray(historicalData) || historicalData.length === 0) {
            throw new Error('بيانات التاريخ مطلوبة لحساب المؤشرات');
        }

        console.log(`حساب المؤشرات للبيانات التاريخية: ${historicalData.length} نقطة`);

        // حساب المؤشرات الفنية
        const technicalIndicators = existingIndicators 
            ? existingIndicators 
            : calculateAllIndicators(historicalData);

        // تحديد الاستراتيجية تلقائياً بناءً على البيانات
        const selectedStrategy = strategyType === 'AUTO' 
            ? selectOptimalStrategy(technicalIndicators, historicalData)
            : strategyType;

        // تطبيق منطق الاستراتيجية
        const strategyResult = applyStrategyLogic(
            selectedStrategy,
            technicalIndicators,
            currentPrice || historicalData[historicalData.length - 1].close,
            historicalData
        );

        // حساب مستوى الثقة
        const confidence = calculateConfidenceLevel(technicalIndicators, strategyResult);

        const result = {
            success: true,
            data: {
                technical_indicators: technicalIndicators,
                applied_strategy: selectedStrategy,
                strategy_result: {
                    ...strategyResult,
                    confidence: confidence
                },
                analysis_summary: {
                    total_indicators: Object.keys(technicalIndicators).length,
                    strongest_signals: getStrongestSignals(technicalIndicators),
                    trend_direction: technicalIndicators.moving_averages.trend,
                    volatility_level: technicalIndicators.volatility.level,
                    volume_status: technicalIndicators.volume.status
                }
            },
            timestamp: new Date().toISOString()
        };

        return new Response(JSON.stringify(result), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('خطأ في حساب المؤشرات:', error);

        const errorResponse = {
            error: {
                code: 'CALCULATE_INDICATORS_ERROR',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});

// حساب جميع المؤشرات الفنية
function calculateAllIndicators(data: any[]): TechnicalIndicators {
    const closes = data.map(d => d.close);
    const highs = data.map(d => d.high);
    const lows = data.map(d => d.low);
    const volumes = data.map(d => d.volume || 0);

    // RSI
    const rsi = calculateRSI(closes, 14);
    const rsiSignal = rsi > 70 ? 'OVERBOUGHT' : rsi < 30 ? 'OVERSOLD' : 'NEUTRAL';

    // MACD
    const macd = calculateMACD(closes);

    // Moving Averages
    const ema9 = calculateEMA(closes, 9);
    const ema12 = calculateEMA(closes, 12);
    const ema20 = calculateEMA(closes, 20);
    const ema21 = calculateEMA(closes, 21);
    const ema26 = calculateEMA(closes, 26);
    const ema50 = calculateEMA(closes, 50);
    const ema100 = calculateEMA(closes, 100);
    const ema200 = calculateEMA(closes, 200);

    const maTrend = getMATrend(ema9, ema12, ema20, ema21, ema26, ema50, ema100, ema200);

    // Bollinger Bands
    const bollingerBands = calculateBollingerBands(closes, 20);
    const bbPosition = getBBPosition(closes[closes.length - 1], bollingerBands);
    const bbSqueeze = calculateBollingerSqueeze(closes, 20);

    // Support & Resistance
    const supportResistance = calculateSupportResistance(highs, lows);
    const currentPrice = closes[closes.length - 1];
    const distanceToSupport = ((currentPrice - supportResistance.support) / currentPrice * 100).toFixed(2);
    const distanceToResistance = ((supportResistance.resistance - currentPrice) / currentPrice * 100).toFixed(2);

    // Volatility (ATR)
    const atr = calculateATR(highs, lows, closes, 14);
    const volatilityLevel = atr > (currentPrice * 0.02) ? 'HIGH' : atr > (currentPrice * 0.01) ? 'MEDIUM' : 'LOW';

    // Volume Analysis
    const avgVolume = volumes.reduce((a, b) => a + b, 0) / volumes.length;
    const currentVolume = volumes[volumes.length - 1];
    const volumeRatio = currentVolume / avgVolume;
    const volumeStatus = volumeRatio > 1.5 ? 'HIGH' : volumeRatio < 0.5 ? 'LOW' : 'NORMAL';

    // Stochastic RSI
    const stochRSI = calculateStochasticRSI(closes, 14);
    const stochRSISignal = stochRSI > 0.8 ? 'OVERBOUGHT' : stochRSI < 0.2 ? 'OVERSOLD' : 'NEUTRAL';

    // ADX (Average Directional Index)
    const adx = calculateADX(highs, lows, closes, 14);
    const adxStrength = adx > 25 ? 'STRONG_TREND' : adx > 15 ? 'MODERATE_TREND' : 'WEAK_TREND';

    // Williams %R
    const williamsR = calculateWilliamsR(highs, lows, closes, 14);
    const williamsRSignal = williamsR > -20 ? 'OVERBOUGHT' : williamsR < -80 ? 'OVERSOLD' : 'NEUTRAL';

    return {
        rsi: {
            value: rsi,
            signal: rsiSignal,
            strength: Math.abs(rsi - 50)
        },
        macd: {
            value: macd.macd,
            signal: macd.signal,
            histogram: macd.histogram,
            trend: macd.histogram > 0 ? 'BULLISH' : macd.histogram < 0 ? 'BEARISH' : 'NEUTRAL'
        },
        moving_averages: {
            ema9,
            ema12,
            ema20,
            ema21,
            ema26,
            ema50,
            ema100,
            ema200,
            trend: maTrend
        },
        bollinger_bands: {
            upper: bollingerBands.upper,
            middle: bollingerBands.middle,
            lower: bollingerBands.lower,
            position: bbPosition,
            squeeze: bbSqueeze
        },
        support_resistance: {
            support: supportResistance.support,
            resistance: supportResistance.resistance,
            distance_to_support: distanceToSupport,
            distance_to_resistance: distanceToResistance
        },
        volatility: {
            atr,
            level: volatilityLevel
        },
        volume: {
            current: currentVolume,
            average: avgVolume,
            ratio: volumeRatio.toFixed(2),
            status: volumeStatus
        },
        stochastic_rsi: {
            value: stochRSI,
            signal: stochRSISignal
        },
        adx: {
            value: adx,
            strength: adxStrength
        },
        williams_r: {
            value: williamsR,
            signal: williamsRSignal
        }
    };
}









// دوال حساب المؤشرات الفنية المحسنة

// RSI Calculation
function calculateRSI(prices: number[], period: number = 14): number {
    if (prices.length < period + 1) return 50;

    let gains = 0;
    let losses = 0;

    for (let i = prices.length - period; i < prices.length; i++) {
        const change = prices[i] - prices[i - 1];
        if (change > 0) gains += change;
        else losses += Math.abs(change);
    }

    const avgGain = gains / period;
    const avgLoss = losses / period;

    if (avgLoss === 0) return 100;
    const rs = avgGain / avgLoss;
    return 100 - (100 / (1 + rs));
}

// EMA Calculation
function calculateEMA(prices: number[], period: number): number {
    if (prices.length < period) return prices[prices.length - 1];

    const multiplier = 2 / (period + 1);
    let ema = prices.slice(0, period).reduce((a, b) => a + b) / period;

    for (let i = period; i < prices.length; i++) {
        ema = (prices[i] - ema) * multiplier + ema;
    }

    return ema;
}

// MACD Calculation
function calculateMACD(prices: number[]) {
    const ema12 = calculateEMA(prices, 12);
    const ema26 = calculateEMA(prices, 26);
    const macdLine = ema12 - ema26;

    const macdValues = [macdLine];
    const signalLine = calculateEMA(macdValues, 9);
    const histogram = macdLine - signalLine;

    return {
        macd: macdLine,
        signal: signalLine,
        histogram: histogram
    };
}

// Bollinger Bands Calculation
function calculateBollingerBands(prices: number[], period: number = 20) {
    const slice = prices.slice(-period);
    const middle = slice.reduce((a, b) => a + b) / period;

    const squaredDiffs = slice.map(price => Math.pow(price - middle, 2));
    const variance = squaredDiffs.reduce((a, b) => a + b) / period;
    const stdDev = Math.sqrt(variance);

    return {
        upper: middle + (stdDev * 2),
        middle: middle,
        lower: middle - (stdDev * 2)
    };
}

// Support & Resistance Calculation
function calculateSupportResistance(highs: number[], lows: number[]) {
    const recentHighs = highs.slice(-20);
    const recentLows = lows.slice(-20);

    const resistance = Math.max(...recentHighs);
    const support = Math.min(...recentLows);

    return { support, resistance };
}

// ATR Calculation
function calculateATR(highs: number[], lows: number[], closes: number[], period: number = 14): number {
    if (highs.length < period + 1) return 0;

    const trueRanges: number[] = [];

    for (let i = 1; i < highs.length; i++) {
        const high = highs[i];
        const low = lows[i];
        const prevClose = closes[i - 1];

        const tr = Math.max(
            high - low,
            Math.abs(high - prevClose),
            Math.abs(low - prevClose)
        );

        trueRanges.push(tr);
    }

    const atr = trueRanges.slice(-period).reduce((a, b) => a + b) / period;
    return atr;
}

// Stochastic RSI Calculation
function calculateStochasticRSI(prices: number[], period: number = 14): number {
    const rsiValues: number[] = [];

    for (let i = period; i < prices.length; i++) {
        const slice = prices.slice(i - period, i + 1);
        rsiValues.push(calculateRSI(slice, period));
    }

    if (rsiValues.length < 14) return 0.5;

    const recentRSI = rsiValues.slice(-14);
    const minRSI = Math.min(...recentRSI);
    const maxRSI = Math.max(...recentRSI);
    const currentRSI = recentRSI[recentRSI.length - 1];

    if (maxRSI === minRSI) return 0.5;

    return (currentRSI - minRSI) / (maxRSI - minRSI);
}

// ADX Calculation
function calculateADX(highs: number[], lows: number[], closes: number[], period: number = 14): number {
    if (highs.length < period + 1) return 0;

    const dms: { plus: number[], minus: number[] } = { plus: [], minus: [] };

    for (let i = 1; i < highs.length; i++) {
        const highDiff = highs[i] - highs[i - 1];
        const lowDiff = lows[i - 1] - lows[i];

        dms.plus.push(highDiff > lowDiff && highDiff > 0 ? highDiff : 0);
        dms.minus.push(lowDiff > highDiff && lowDiff > 0 ? lowDiff : 0);
    }

    const avgPlusDM = dms.plus.slice(-period).reduce((a, b) => a + b) / period;
    const avgMinusDM = dms.minus.slice(-period).reduce((a, b) => a + b) / period;

    const atr = calculateATR(highs, lows, closes, period);
    if (atr === 0) return 0;

    const plusDI = (avgPlusDM / atr) * 100;
    const minusDI = (avgMinusDM / atr) * 100;

    const dx = Math.abs(plusDI - minusDI) / (plusDI + minusDI) * 100;
    return dx;
}

// Williams %R Calculation
function calculateWilliamsR(highs: number[], lows: number[], closes: number[], period: number = 14): number {
    if (highs.length < period) return -50;

    const recentHighs = highs.slice(-period);
    const recentLows = lows.slice(-period);
    const currentClose = closes[closes.length - 1];

    const highestHigh = Math.max(...recentHighs);
    const lowestLow = Math.min(...recentLows);

    if (highestHigh === lowestLow) return -50;

    return ((highestHigh - currentClose) / (highestHigh - lowestLow)) * -100;
}

// دوال تطبيق الاستراتيجيات

// اختيار الاستراتيجية المثلى
function selectOptimalStrategy(indicators: TechnicalIndicators, data: any[]): string {
    const timeframe = data.length;
    
    if (timeframe <= 60) return 'M1';
    else if (timeframe <= 300) return 'M5';
    else if (timeframe <= 900) return 'M15';
    else if (timeframe <= 3600) return 'H1';
    else if (timeframe <= 14400) return 'H4';
    else return 'D1';
}

// تطبيق منطق الاستراتيجية
function applyStrategyLogic(
    strategyType: string, 
    indicators: TechnicalIndicators, 
    currentPrice: number, 
    historicalData: any[]
): StrategyResult {
    let signals: string[] = [];
    let reasoning: string[] = [];
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;

    switch (strategyType) {
        case 'M1':
        case 'M5':
            ({ signals, reasoning, entryPoint, stopLoss, takeProfit } = applyScalpingStrategy(indicators, currentPrice, strategyType));
            break;
        case 'M15':
        case 'H1':
            ({ signals, reasoning, entryPoint, stopLoss, takeProfit } = applyDayTradingStrategy(indicators, currentPrice, strategyType));
            break;
        case 'H4':
            ({ signals, reasoning, entryPoint, stopLoss, takeProfit } = applySwingTradingStrategy(indicators, currentPrice, strategyType));
            break;
        case 'D1':
            ({ signals, reasoning, entryPoint, stopLoss, takeProfit } = applyPositionTradingStrategy(indicators, currentPrice, strategyType));
            break;
        default:
            ({ signals, reasoning, entryPoint, stopLoss, takeProfit } = applyDefaultStrategy(indicators, currentPrice));
    }

    return {
        entryPoint,
        stopLoss,
        takeProfit,
        reasoning,
        signals,
        confidence: calculateConfidenceLevel(indicators, { signals, reasoning })
    };
}

// استراتيجية السكالبينغ
function applyScalpingStrategy(indicators: TechnicalIndicators, currentPrice: number, timeframe: string) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;

    const bb = indicators.bollinger_bands;
    const ema = indicators.moving_averages;
    const rsi = indicators.rsi;
    const stochRSI = indicators.stochastic_rsi;

    if (currentPrice <= bb.lower * 1.001 && ema.ema9 > ema.ema21 && stochRSI.value < 0.2 && rsi.value < 40) {
        signals.push('شراء سكالبينغ');
        reasoning.push('السعر عند الحد السفلي للـ Bollinger Bands');
        reasoning.push('EMA9 فوق EMA21 (اتجاه صاعد)');
        reasoning.push('Stochastic RSI في منطقة تشبع بيعي');

        entryPoint = currentPrice;
        stopLoss = bb.lower * 0.998;
        takeProfit = bb.middle;
    } else if (currentPrice >= bb.upper * 0.999 && ema.ema9 < ema.ema21 && stochRSI.value > 0.8 && rsi.value > 60) {
        signals.push('بيع سكالبينغ');
        reasoning.push('السعر عند الحد العلوي للـ Bollinger Bands');
        reasoning.push('EMA9 تحت EMA21 (اتجاه هابط)');
        reasoning.push('Stochastic RSI في منطقة تشبع شرائي');

        entryPoint = currentPrice;
        stopLoss = bb.upper * 1.002;
        takeProfit = bb.middle;
    } else {
        signals.push('محايد - انتظار إشارة أوضح');
        reasoning.push('شروط الدخول غير مكتملة');

        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.999;
        takeProfit = currentPrice * 1.001;
    }

    return { signals, reasoning, entryPoint, stopLoss, takeProfit };
}

// استراتيجية التداول اليومي
function applyDayTradingStrategy(indicators: TechnicalIndicators, currentPrice: number, timeframe: string) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;

    const ema = indicators.moving_averages;
    const rsi = indicators.rsi;
    const macd = indicators.macd;
    const volume = indicators.volume;
    const sr = indicators.support_resistance;

    if (ema.trend.includes('UP') && rsi.value > 40 && rsi.value < 70 && macd.histogram > 0 && volume.status !== 'LOW') {
        signals.push('شراء يومي');
        reasoning.push('اتجاه صاعد مؤكد');
        reasoning.push('RSI في منطقة فعالة');
        reasoning.push('MACD إيجابي');

        entryPoint = currentPrice;
        stopLoss = sr.support;
        takeProfit = sr.resistance;
    } else if (ema.trend.includes('DOWN') && rsi.value > 30 && rsi.value < 80 && macd.histogram < 0 && volume.status !== 'LOW') {
        signals.push('بيع يومي');
        reasoning.push('اتجاه هابط مؤكد');
        reasoning.push('RSI في منطقة فعالة');
        reasoning.push('MACD سلبي');

        entryPoint = currentPrice;
        stopLoss = sr.resistance;
        takeProfit = sr.support;
    } else {
        signals.push('محايد - انتظار حركة أوضح');
        reasoning.push('التحليل اليومي يحتاج لمزيد من التأكيد');

        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.98;
        takeProfit = currentPrice * 1.02;
    }

    return { signals, reasoning, entryPoint, stopLoss, takeProfit };
}

// استراتيجية السوينغ تريدينغ
function applySwingTradingStrategy(indicators: TechnicalIndicators, currentPrice: number, timeframe: string) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;

    const ema = indicators.moving_averages;
    const adx = indicators.adx;
    const sr = indicators.support_resistance;
    const williamsR = indicators.williams_r;

    if (ema.ema50 > ema.ema200 && adx.value > 25 && currentPrice > sr.support && williamsR.value < -50) {
        signals.push('شراء سوينغ');
        reasoning.push('اتجاه صاعد طويل المدى');
        reasoning.push('قوة اتجاه قوية');
        reasoning.push('Williams %R يشير لتحرر');

        entryPoint = currentPrice;
        stopLoss = sr.support * 0.99;
        takeProfit = sr.resistance;
    } else if (ema.ema50 < ema.ema200 && adx.value > 25 && currentPrice < sr.resistance && williamsR.value > -50) {
        signals.push('بيع سوينغ');
        reasoning.push('اتجاه هابط طويل المدى');
        reasoning.push('قوة اتجاه قوية');
        reasoning.push('Williams %R يشير للتشبع');

        entryPoint = currentPrice;
        stopLoss = sr.resistance * 1.01;
        takeProfit = sr.support;
    } else {
        signals.push('محايد - تحليل سوينغ');
        reasoning.push('تحتاج لحركة أقوى أو تأكيد إضافي');

        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.95;
        takeProfit = currentPrice * 1.05;
    }

    return { signals, reasoning, entryPoint, stopLoss, takeProfit };
}

// استراتيجية تداول المراكز
function applyPositionTradingStrategy(indicators: TechnicalIndicators, currentPrice: number, timeframe: string) {
    const signals: string[] = [];
    const reasoning: string[] = [];
    let entryPoint = currentPrice;
    let stopLoss = currentPrice;
    let takeProfit = currentPrice;

    const ema = indicators.moving_averages;
    const volume = indicators.volume;

    if (ema.ema100 > ema.ema200 && currentPrice > ema.ema100 && volume.status !== 'LOW') {
        signals.push('شراء مراكز');
        reasoning.push('اتجاه صاعد طويل المدى قوي');
        reasoning.push('السعر فوق المتوسط المتحرك الأطول');

        entryPoint = currentPrice;
        stopLoss = ema.ema100 * 0.98;
        takeProfit = currentPrice * 1.10;
    } else if (ema.ema100 < ema.ema200 && currentPrice < ema.ema100 && volume.status !== 'LOW') {
        signals.push('بيع مراكز');
        reasoning.push('اتجاه هابط طويل المدى قوي');
        reasoning.push('السعر تحت المتوسط المتحرك الأطول');

        entryPoint = currentPrice;
        stopLoss = ema.ema100 * 1.02;
        takeProfit = currentPrice * 0.90;
    } else {
        signals.push('محايد - تدوال المراكز');
        reasoning.push('تحتاج لاتجاه طويل المدى واضح');

        entryPoint = currentPrice;
        stopLoss = currentPrice * 0.90;
        takeProfit = currentPrice * 1.10;
    }

    return { signals, reasoning, entryPoint, stopLoss, takeProfit };
}

// الاستراتيجية الافتراضية
function applyDefaultStrategy(indicators: TechnicalIndicators, currentPrice: number) {
    const signals: string[] = ['انتظار - تحليل افتراضي'];
    const reasoning: string[] = ['استخدام الاستراتيجية الافتراضية'];
    return {
        signals,
        reasoning,
        entryPoint: currentPrice,
        stopLoss: currentPrice * 0.97,
        takeProfit: currentPrice * 1.03
    };
}

// حساب مستوى الثقة
function calculateConfidenceLevel(indicators: TechnicalIndicators, result: any): number {
    let confidence = 50;

    if (indicators.moving_averages.trend.includes('STRONG')) confidence += 20;
    else if (indicators.moving_averages.trend.includes('UP') || indicators.moving_averages.trend.includes('DOWN')) confidence += 15;

    if (indicators.adx.strength === 'STRONG_TREND') confidence += 15;
    else if (indicators.adx.strength === 'MODERATE_TREND') confidence += 10;

    if (indicators.volume.status === 'HIGH') confidence += 10;
    else if (indicators.volume.status === 'NORMAL') confidence += 5;

    if (indicators.volatility.level === 'HIGH') confidence -= 10;

    return Math.min(confidence, 95);
}

// الحصول على أقوى الإشارات
function getStrongestSignals(indicators: TechnicalIndicators): string[] {
    const signals: string[] = [];

    if (indicators.rsi.signal === 'OVERSOLD') signals.push('RSI يشير لفرصة شراء');
    else if (indicators.rsi.signal === 'OVERBOUGHT') signals.push('RSI يشير لفرصة بيع');

    if (indicators.macd.trend === 'BULLISH') signals.push('MACD إيجابي');
    else if (indicators.macd.trend === 'BEARISH') signals.push('MACD سلبي');

    if (indicators.bollinger_bands.position === 'BELOW_LOWER') signals.push('فرصة شراء - تحت Bollinger Bands');
    else if (indicators.bollinger_bands.position === 'ABOVE_UPPER') signals.push('فرصة بيع - فوق Bollinger Bands');

    return signals;
}

// دوال مساعدة
function getMATrend(ema9: number, ema12: number, ema20: number, ema21: number, 
                   ema26: number, ema50: number, ema100: number, ema200: number): string {
    const uptrend = ema9 > ema12 && ema12 > ema20 && ema20 > ema21 && 
                   ema21 > ema26 && ema26 > ema50 && ema50 > ema100 && ema100 > ema200;
    const strongUptrend = uptrend && ema50 > ema100 * 1.02;
    
    const downtrend = ema9 < ema12 && ema12 < ema20 && ema20 < ema21 && 
                     ema21 < ema26 && ema26 < ema50 && ema50 < ema100 && ema100 < ema200;
    const strongDowntrend = downtrend && ema50 < ema100 * 0.98;

    if (strongUptrend) return 'STRONG_UPTREND';
    if (uptrend) return 'UPTREND';
    if (strongDowntrend) return 'STRONG_DOWNTREND';
    if (downtrend) return 'DOWNTREND';
    return 'SIDEWAYS';
}

function getBBPosition(currentPrice: number, bb: {upper: number, middle: number, lower: number}): string {
    if (currentPrice > bb.upper) return 'ABOVE_UPPER';
    if (currentPrice < bb.lower) return 'BELOW_LOWER';
    return 'MIDDLE';
}

function calculateBollingerSqueeze(prices: number[], period: number): boolean {
    const bollingerBands = calculateBollingerBands(prices, period);
    const squeezeThreshold = 0.01;
    
    const bandWidth = (bollingerBands.upper - bollingerBands.lower) / bollingerBands.middle;
    return bandWidth < squeezeThreshold;
}