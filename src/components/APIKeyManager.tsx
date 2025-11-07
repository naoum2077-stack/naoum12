import React, { useState } from 'react'
import { Eye, EyeOff, Key, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface APIKeyManagerProps {
  className?: string
}

const APIKeyManager: React.FC<APIKeyManagerProps> = ({ className = '' }) => {
  const [twelveDataApiKey, setTwelveDataApiKey] = useState('')
  const [geminiApiKey, setGeminiApiKey] = useState('')
  const [showTwelveDataKey, setShowTwelveDataKey] = useState(false)
  const [showGeminiKey, setShowGeminiKey] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSave = async () => {
    if (!twelveDataApiKey.trim() && !geminiApiKey.trim()) {
      setStatus('error')
      setMessage('يرجى إدخال مفتاح واحد على الأقل')
      return
    }

    setIsLoading(true)
    setStatus('idle')
    setMessage('')

    try {
      // حفظ المفاتيح في localStorage
      if (twelveDataApiKey.trim()) {
        localStorage.setItem('twelve_data_api_key', twelveDataApiKey)
      }
      
      if (geminiApiKey.trim()) {
        localStorage.setItem('gemini_api_key', geminiApiKey)
      }
      
      // محاكاة اختبار المفتاح
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setStatus('success')
      const savedKeys = []
      if (twelveDataApiKey.trim()) savedKeys.push('Twelve Data')
      if (geminiApiKey.trim()) savedKeys.push('Gemini AI')
      
      setMessage(`تم حفظ مفاتيح ${savedKeys.join(' و ')} بنجاح! سيتم استخدامها في التحليلات القادمة.`)
      
      // مسح الحقول بعد الحفظ الناجح
      setTimeout(() => {
        setTwelveDataApiKey('')
        setGeminiApiKey('')
        setStatus('idle')
        setMessage('')
      }, 3000)

    } catch (error) {
      setStatus('error')
      setMessage('حدث خطأ أثناء حفظ مفاتيح API. يرجى المحاولة مرة أخرى.')
    } finally {
      setIsLoading(false)
    }
  }

  const loadCurrentApiKeys = () => {
    const savedTwelveDataKey = localStorage.getItem('twelve_data_api_key')
    const savedGeminiKey = localStorage.getItem('gemini_api_key')
    
    if (savedTwelveDataKey) {
      setTwelveDataApiKey(savedTwelveDataKey)
    }
    
    if (savedGeminiKey) {
      setGeminiApiKey(savedGeminiKey)
    }
  }

  return (
    <div className={`backdrop-blur-glass bg-glass-light border border-glass-light rounded-glass shadow-glass p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-10 h-10 bg-gradient-accent rounded-full flex items-center justify-center">
            <Key className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">إعدادات API</h3>
            <p className="text-white/60 text-sm">تخصيص مفاتيح Twelve Data و Gemini AI</p>
          </div>
        </div>
        
        <button
          onClick={loadCurrentApiKeys}
          className="text-accent-blue hover:text-accent-blue/80 text-sm font-medium transition-colors"
        >
          تحميل الحالي
        </button>
      </div>

      <div className="space-y-6">
        {/* Twelve Data API Key Input */}
        <div>
          <label className="block text-white/90 text-sm font-semibold mb-2 flex items-center space-x-2 rtl:space-x-reverse">
            <span>مفتاح Twelve Data API</span>
            <span className="text-accent-blue text-xs">(بيانات السوق)</span>
          </label>
          <div className="relative">
            <input
              type={showTwelveDataKey ? 'text' : 'password'}
              value={twelveDataApiKey}
              onChange={(e) => setTwelveDataApiKey(e.target.value)}
              placeholder="أدخل مفتاح Twelve Data API الخاص بك"
              className="w-full px-4 py-3 pr-12 bg-glass-medium border border-glass-light rounded-glass text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-accent-blue/50 focus:border-accent-blue/50 transition-all"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowTwelveDataKey(!showTwelveDataKey)}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white/70 transition-colors"
              disabled={isLoading}
            >
              {showTwelveDataKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-white/40 text-xs mt-1">
            يمكنك الحصول على مفتاح مجاني من:{' '}
            <a 
              href="https://twelvedata.com/pricing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent-blue hover:text-accent-blue/80 underline"
            >
              twelvedata.com
            </a>
          </p>
        </div>

        {/* Gemini AI API Key Input */}
        <div>
          <label className="block text-white/90 text-sm font-semibold mb-2 flex items-center space-x-2 rtl:space-x-reverse">
            <span>مفتاح Gemini AI API</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 text-xs">(تحليل ذكي)</span>
          </label>
          <div className="relative">
            <input
              type={showGeminiKey ? 'text' : 'password'}
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              placeholder="أدخل مفتاح Google Gemini AI الخاص بك"
              className="w-full px-4 py-3 pr-12 bg-glass-medium border border-purple-500/30 rounded-glass text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowGeminiKey(!showGeminiKey)}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white/70 transition-colors"
              disabled={isLoading}
            >
              {showGeminiKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-white/40 text-xs mt-1">
            احصل على مفتاح مجاني من:{' '}
            <a 
              href="https://aistudio.google.com/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 hover:opacity-80 underline"
            >
              Google AI Studio
            </a>
          </p>
        </div>

        {/* Status Messages */}
        {status !== 'idle' && message && (
          <div className={`flex items-center space-x-2 rtl:space-x-reverse p-3 rounded-glass ${
            status === 'success' 
              ? 'bg-success/20 text-success border border-success/30' 
              : 'bg-danger/20 text-danger border border-danger/30'
          }`}>
            {status === 'success' ? (
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
            ) : (
              <XCircle className="w-5 h-5 flex-shrink-0" />
            )}
            <span className="text-sm">{message}</span>
          </div>
        )}

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isLoading || (!twelveDataApiKey.trim() && !geminiApiKey.trim())}
          className={`w-full py-3 rounded-glass font-bold text-white transition-all duration-300 ${
            isLoading || (!twelveDataApiKey.trim() && !geminiApiKey.trim())
              ? 'bg-glass-medium cursor-not-allowed opacity-50'
              : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-glow-purple transform hover:scale-[1.02]'
          }`}
        >
          {isLoading ? (
            <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>جاري الحفظ...</span>
            </div>
          ) : (
            <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
              <Key className="w-5 h-5" />
              <span>حفظ مفاتيح API</span>
            </div>
          )}
        </button>

        {/* Current Status */}
        <div className="space-y-2 text-white/60 text-sm">
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <AlertCircle className="w-4 h-4" />
            <span>
              Twelve Data: {localStorage.getItem('twelve_data_api_key') ? 'محفوظ ✓' : 'افتراضي'}
            </span>
          </div>
          <div className="flex items-center space-x-2 rtl:space-x-reverse">
            <AlertCircle className="w-4 h-4 text-purple-400" />
            <span>
              Gemini AI: {localStorage.getItem('gemini_api_key') ? 'محفوظ ✓' : 'افتراضي'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default APIKeyManager