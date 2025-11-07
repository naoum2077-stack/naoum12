import React, { useState } from 'react'
import { TrendingUp, Clock, BarChart3, DollarSign, Bitcoin } from 'lucide-react'

interface Pair {
  symbol: string
  name: string
  nameAr: string
  category: string
  exchange?: string
}

// أزواج الفوركس الرئيسية المجانية (من Twelve Data API)
const MAJOR_FOREX: Pair[] = [
  { symbol: 'EUR/USD', name: 'Euro / US Dollar', nameAr: 'يورو / دولار أمريكي', category: 'Major Forex' },
  { symbol: 'GBP/USD', name: 'British Pound / US Dollar', nameAr: 'جنيه إسترليني / دولار أمريكي', category: 'Major Forex' },
  { symbol: 'USD/JPY', name: 'US Dollar / Japanese Yen', nameAr: 'دولار أمريكي / ين ياباني', category: 'Major Forex' },
  { symbol: 'USD/CHF', name: 'US Dollar / Swiss Franc', nameAr: 'دولار أمريكي / فرنك سويسري', category: 'Major Forex' },
  { symbol: 'AUD/USD', name: 'Australian Dollar / US Dollar', nameAr: 'دولار أسترالي / دولار أمريكي', category: 'Major Forex' },
  { symbol: 'USD/CAD', name: 'US Dollar / Canadian Dollar', nameAr: 'دولار أمريكي / دولار كندي', category: 'Major Forex' },
  { symbol: 'NZD/USD', name: 'New Zealand Dollar / US Dollar', nameAr: 'دولار نيوزيلندي / دولار أمريكي', category: 'Major Forex' }
]

// أزواج الفوركس الثانوية المجانية
const MINOR_FOREX: Pair[] = [
  { symbol: 'EUR/GBP', name: 'Euro / British Pound', nameAr: 'يورو / جنيه إسترليني', category: 'Minor Forex' },
  { symbol: 'EUR/JPY', name: 'Euro / Japanese Yen', nameAr: 'يورو / ين ياباني', category: 'Minor Forex' },
  { symbol: 'EUR/CHF', name: 'Euro / Swiss Franc', nameAr: 'يورو / فرنك سويسري', category: 'Minor Forex' },
  { symbol: 'EUR/AUD', name: 'Euro / Australian Dollar', nameAr: 'يورو / دولار أسترالي', category: 'Minor Forex' },
  { symbol: 'EUR/CAD', name: 'Euro / Canadian Dollar', nameAr: 'يورو / دولار كندي', category: 'Minor Forex' },
  { symbol: 'EUR/NZD', name: 'Euro / New Zealand Dollar', nameAr: 'يورو / دولار نيوزيلندي', category: 'Minor Forex' },
  { symbol: 'GBP/JPY', name: 'British Pound / Japanese Yen', nameAr: 'جنيه إسترليني / ين ياباني', category: 'Minor Forex' },
  { symbol: 'GBP/CHF', name: 'British Pound / Swiss Franc', nameAr: 'جنيه إسترليني / فرنك سويسري', category: 'Minor Forex' },
  { symbol: 'GBP/AUD', name: 'British Pound / Australian Dollar', nameAr: 'جنيه إسترليني / دولار أسترالي', category: 'Minor Forex' },
  { symbol: 'GBP/CAD', name: 'British Pound / Canadian Dollar', nameAr: 'جنيه إسترليني / دولار كندي', category: 'Minor Forex' },
  { symbol: 'GBP/NZD', name: 'British Pound / New Zealand Dollar', nameAr: 'جنيه إسترليني / دولار نيوزيلندي', category: 'Minor Forex' },
  { symbol: 'AUD/JPY', name: 'Australian Dollar / Japanese Yen', nameAr: 'دولار أسترالي / ين ياباني', category: 'Minor Forex' },
  { symbol: 'AUD/CHF', name: 'Australian Dollar / Swiss Franc', nameAr: 'دولار أسترالي / فرنك سويسري', category: 'Minor Forex' },
  { symbol: 'AUD/CAD', name: 'Australian Dollar / Canadian Dollar', nameAr: 'دولار أسترالي / دولار كندي', category: 'Minor Forex' },
  { symbol: 'AUD/NZD', name: 'Australian Dollar / New Zealand Dollar', nameAr: 'دولار أسترالي / دولار نيوزيلندي', category: 'Minor Forex' },
  { symbol: 'CAD/CHF', name: 'Canadian Dollar / Swiss Franc', nameAr: 'دولار كندي / فرنك سويسري', category: 'Minor Forex' },
  { symbol: 'CHF/JPY', name: 'Swiss Franc / Japanese Yen', nameAr: 'فرنك سويسري / ين ياباني', category: 'Minor Forex' },
  { symbol: 'NZD/JPY', name: 'New Zealand Dollar / Japanese Yen', nameAr: 'دولار نيوزيلندي / ين ياباني', category: 'Minor Forex' },
  { symbol: 'NZD/CHF', name: 'New Zealand Dollar / Swiss Franc', nameAr: 'دولار نيوزيلندي / فرنك سويسري', category: 'Minor Forex' },
  { symbol: 'NZD/CAD', name: 'New Zealand Dollar / Canadian Dollar', nameAr: 'دولار نيوزيلندي / دولار كندي', category: 'Minor Forex' }
]

// الأسهم الأمريكية المجانية (من Twelve Data API)
const US_STOCKS: Pair[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', nameAr: 'شركة أبل', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'MSFT', name: 'Microsoft Corporation', nameAr: 'شركة مايكروسوفت', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'GOOGL', name: 'Alphabet Inc. (Class A)', nameAr: 'شركة ألفابت (جوجل)', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', nameAr: 'شركة أمازون', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'TSLA', name: 'Tesla Inc.', nameAr: 'شركة تسلا', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'META', name: 'Meta Platforms Inc.', nameAr: 'شركة ميتا (فيسبوك)', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'NVDA', name: 'NVIDIA Corporation', nameAr: 'شركة إنفيديا', category: 'US Stocks', exchange: 'NASDAQ' },
  { symbol: 'JPM', name: 'JPMorgan Chase & Co.', nameAr: 'شركة جي بي مورجان تشيس', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'V', name: 'Visa Inc.', nameAr: 'شركة فيزا', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway Inc. (Class B)', nameAr: 'شركة بيركشاير هاثاواي', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', nameAr: 'شركة جونسون آند جونسون', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'PG', name: 'Procter & Gamble Co.', nameAr: 'شركة بروكتر آند جامبل', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'UNH', name: 'UnitedHealth Group Inc.', nameAr: 'مجموعة يونايتد هيلث', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'HD', name: 'Home Depot Inc.', nameAr: 'شركة هوم ديبوت', category: 'US Stocks', exchange: 'NYSE' },
  { symbol: 'MA', name: 'Mastercard Inc.', nameAr: 'شركة ماستركارد', category: 'US Stocks', exchange: 'NYSE' }
]

// العملات المشفرة المجانية (من Twelve Data API)
const CRYPTO_PAIRS: Pair[] = [
  { symbol: 'BTC/USD', name: 'Bitcoin / US Dollar', nameAr: 'بيتكوين / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Coinbase Pro' },
  { symbol: 'ETH/USD', name: 'Ethereum / US Dollar', nameAr: 'إيثريوم / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Huobi' },
  { symbol: 'ETH/BTC', name: 'Ethereum / Bitcoin', nameAr: 'إيثريوم / بيتكوين', category: 'Cryptocurrency', exchange: 'Huobi' },
  { symbol: 'BTC/EUR', name: 'Bitcoin / Euro', nameAr: 'بيتكوين / يورو', category: 'Cryptocurrency', exchange: 'Coinbase Pro' },
  { symbol: 'ETH/EUR', name: 'Ethereum / Euro', nameAr: 'إيثريوم / يورو', category: 'Cryptocurrency', exchange: 'Coinbase Pro' },
  { symbol: 'LTC/USD', name: 'Litecoin / US Dollar', nameAr: 'لايتكوين / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Coinbase Pro' },
  { symbol: 'XRP/USD', name: 'Ripple / US Dollar', nameAr: 'ريبل / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Bitstamp' },
  { symbol: 'ADA/USD', name: 'Cardano / US Dollar', nameAr: 'كاردانو / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Binance' },
  { symbol: 'DOT/USD', name: 'Polkadot / US Dollar', nameAr: 'بولكادوت / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Binance' },
  { symbol: 'LINK/USD', name: 'Chainlink / US Dollar', nameAr: 'تشين لينك / دولار أمريكي', category: 'Cryptocurrency', exchange: 'Coinbase Pro' }
]

const ALL_PAIRS = [...MAJOR_FOREX, ...MINOR_FOREX, ...US_STOCKS, ...CRYPTO_PAIRS]

const TIMEFRAMES = [
  { value: '1m', label: 'M1', desc: 'سكالبينغ فوري', risk: 'عالي جداً' },
  { value: '5m', label: 'M5', desc: 'سكالبينغ متوازن', risk: 'عالي' },
  { value: '15m', label: 'M15', desc: 'Day Trading', risk: 'متوسط' },
  { value: '30m', label: 'M30', desc: 'متوسط المدى', risk: 'متوسط' },
  { value: '1h', label: 'H1', desc: 'Swing قصير', risk: 'متوسط-منخفض' },
  { value: '4h', label: 'H4', desc: 'Swing متقدم', risk: 'منخفض' },
  { value: '1d', label: 'D1', desc: 'Position Trading', risk: 'منخفض جداً' }
]

interface MarketSelectorProps {
  selectedPair: string
  onPairSelect: (pair: string) => void
  selectedTimeframe: string
  onTimeframeSelect: (timeframe: string) => void
}

const MarketSelector: React.FC<MarketSelectorProps> = ({
  selectedPair,
  onPairSelect,
  selectedTimeframe,
  onTimeframeSelect
}) => {
  const [isTimeframeSelectorOpen, setIsTimeframeSelectorOpen] = useState(false)

  const selectedPairData = ALL_PAIRS.find(p => p.symbol === selectedPair)
  const selectedTimeframeData = TIMEFRAMES.find(t => t.value === selectedTimeframe)

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* أزواج الفوركس الرئيسية */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-right text-cyan-300 flex items-center">
          <DollarSign className="w-6 h-6 ml-2" />
          أزواج الفوركس الرئيسية - مجانية ✅
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
          {MAJOR_FOREX.map((pair) => (
            <button
              key={pair.symbol}
              onClick={() => onPairSelect(pair.symbol)}
              className={`px-3 py-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                selectedPair === pair.symbol
                  ? 'bg-green-500 text-black shadow-lg animate-pulse'
                  : 'bg-black/70 text-cyan-300 hover:bg-green-500/20 hover:text-green-300 border border-cyan-300/30 hover:border-green-300/50'
              }`}
            >
              <div className="font-bold">{pair.symbol}</div>
              <div className="text-xs opacity-70">{pair.nameAr}</div>
              {selectedPair === pair.symbol && (
                <span className="mt-1 block">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* أزواج الفوركس الثانوية */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-right text-cyan-300 flex items-center">
          <TrendingUp className="w-6 h-6 ml-2" />
          أزواج الفوركس الثانوية - مجانية ✅
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {MINOR_FOREX.map((pair) => (
            <button
              key={pair.symbol}
              onClick={() => onPairSelect(pair.symbol)}
              className={`px-3 py-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                selectedPair === pair.symbol
                  ? 'bg-blue-500 text-white shadow-lg animate-pulse'
                  : 'bg-black/70 text-cyan-300 hover:bg-blue-500/20 hover:text-blue-300 border border-cyan-300/30 hover:border-blue-300/50'
              }`}
            >
              <div className="font-bold">{pair.symbol}</div>
              <div className="text-xs opacity-70">{pair.nameAr}</div>
              {selectedPair === pair.symbol && (
                <span className="mt-1 block">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* الأسهم الأمريكية */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-right text-yellow-300 flex items-center">
          <BarChart3 className="w-6 h-6 ml-2" />
          الأسهم الأمريكية - مجانية ✅
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {US_STOCKS.map((pair) => (
            <button
              key={pair.symbol}
              onClick={() => onPairSelect(pair.symbol)}
              className={`px-3 py-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                selectedPair === pair.symbol
                  ? 'bg-yellow-500 text-black shadow-lg animate-pulse'
                  : 'bg-black/70 text-yellow-300 hover:bg-yellow-500/20 hover:text-yellow-300 border border-yellow-300/30 hover:border-yellow-300/50'
              }`}
            >
              <div className="font-bold">{pair.symbol}</div>
              <div className="text-xs opacity-70">{pair.nameAr}</div>
              <div className="text-xs opacity-50">{pair.exchange}</div>
              {selectedPair === pair.symbol && (
                <span className="mt-1 block">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* العملات المشفرة */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4 text-right text-purple-300 flex items-center">
          <Bitcoin className="w-6 h-6 ml-2" />
          العملات المشفرة - مجانية ✅
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {CRYPTO_PAIRS.map((pair) => (
            <button
              key={pair.symbol}
              onClick={() => onPairSelect(pair.symbol)}
              className={`px-3 py-3 rounded-lg text-xs font-medium transition-all duration-300 ${
                selectedPair === pair.symbol
                  ? 'bg-purple-500 text-white shadow-lg animate-pulse'
                  : 'bg-black/70 text-purple-300 hover:bg-purple-500/20 hover:text-purple-300 border border-purple-300/30 hover:border-purple-300/50'
              }`}
            >
              <div className="font-bold">{pair.symbol}</div>
              <div className="text-xs opacity-70">{pair.nameAr}</div>
              <div className="text-xs opacity-50">{pair.exchange}</div>
              {selectedPair === pair.symbol && (
                <span className="mt-1 block">✓</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ملخص الأزواج المتاحة */}
      <div className="mb-8 p-4 rounded-lg border border-green-500/50 bg-green-500/10">
        <div className="text-center">
          <h3 className="text-lg font-bold text-green-300 mb-2">✅ إجمالي الأزواج المتاحة في الخطة المجانية</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="text-cyan-300">
              <span className="font-bold">{MAJOR_FOREX.length}</span> فوركس رئيسية
            </div>
            <div className="text-blue-300">
              <span className="font-bold">{MINOR_FOREX.length}</span> فوركس ثانوية
            </div>
            <div className="text-yellow-300">
              <span className="font-bold">{US_STOCKS.length}</span> أسهم أمريكية
            </div>
            <div className="text-purple-300">
              <span className="font-bold">{CRYPTO_PAIRS.length}</span> عملات مشفرة
            </div>
          </div>
          <div className="mt-2 text-white font-bold">
            المجموع: <span className="text-green-400">{ALL_PAIRS.length}</span> زوج متاح
          </div>
        </div>
      </div>

      {/* الإطارات الزمنية */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-cyan-300">
            اختر الإطار الزمني
          </h2>
          <button
            onClick={() => setIsTimeframeSelectorOpen(!isTimeframeSelectorOpen)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isTimeframeSelectorOpen ? 'إخفاء' : 'عرض'} الخيارات
          </button>
        </div>

        {isTimeframeSelectorOpen && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-4 mb-4">
            {TIMEFRAMES.map((timeframe) => (
              <button
                key={timeframe.value}
                onClick={() => onTimeframeSelect(timeframe.value)}
                className={`p-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedTimeframe === timeframe.value
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-600 text-black shadow-lg'
                    : 'bg-black/70 text-cyan-300 hover:bg-cyan-500/20 border border-cyan-300/30 hover:border-cyan-500/50'
                }`}
              >
                <div className="text-center">
                  <div className={`text-2xl font-bold mb-1 ${
                    selectedTimeframe === timeframe.value ? 'text-black' : 'text-cyan-300'
                  }`}>{timeframe.label}</div>
                  <div className="text-xs mb-2">{timeframe.desc}</div>
                  <div className={`text-xs px-2 py-1 rounded ${
                    selectedTimeframe === timeframe.value 
                      ? 'bg-black/20 text-black' 
                      : 'bg-cyan-500/20 text-cyan-300'
                  }`}>
                    {timeframe.risk}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        <div className="p-4 bg-cyan-500/10 rounded-lg border border-cyan-500/50">
          <div className="flex items-center justify-between">
            <div className="text-right">
              <p className="text-cyan-300 font-medium">الإطار الزمني المختار:</p>
              <p className="text-white font-bold">{selectedTimeframeData?.label}</p>
            </div>
            <div className="text-right">
              <p className="text-cyan-300 font-medium">الزوج المختار:</p>
              <p className="text-white font-bold">{selectedPairData?.symbol}</p>
            </div>
          </div>
          <div className="mt-3 text-center">
            <p className="text-white/70 text-sm">
              {selectedTimeframeData?.desc}
            </p>
            <p className="text-cyan-300 text-xs mt-1">
              مستوى المخاطر: {selectedTimeframeData?.risk}
            </p>
          </div>
        </div>
      </div>

      {/* معلومات إضافية */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-black/70 border border-cyan-300/30 rounded-lg">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
            <BarChart3 className="w-5 h-5 text-green-400" />
            <h3 className="text-lg font-bold text-green-400">معلومات الزوج</h3>
          </div>
          <p className="text-white"><strong>الرمز:</strong> {selectedPairData?.symbol}</p>
          <p className="text-white"><strong>الاسم:</strong> {selectedPairData?.name}</p>
        </div>
        <div className="p-4 bg-black/70 border border-cyan-300/30 rounded-lg">
          <div className="flex items-center space-x-2 rtl:space-x-reverse mb-2">
            <Clock className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-blue-400">معلومات الإطار الزمني</h3>
          </div>
          <p className="text-white"><strong>الإطار:</strong> {selectedTimeframeData?.label}</p>
          <p className="text-white"><strong>الاستراتيجية:</strong> {selectedTimeframeData?.desc}</p>
        </div>
      </div>
    </div>
  )
}

export default MarketSelector