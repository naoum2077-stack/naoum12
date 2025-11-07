import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="w-full backdrop-blur-glass bg-glass-cyber border border-accent-cyan/30 rounded-glass shadow-glow p-6 mb-8 relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0 bg-gradient-ai opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-accent animate-cyber-scan"></div>
      
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-4 rtl:space-x-reverse">
          {/* MiniMax Agent Logo */}
          <div className="w-14 h-14 bg-gradient-cyber rounded-glass border border-accent-cyan/50 flex items-center justify-center animate-ai-pulse">
            <svg className="w-8 h-8 text-cyber-blue" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              <circle cx="12" cy="12" r="3" fill="currentColor" opacity="0.6"/>
            </svg>
          </div>
          
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-gradient-accent bg-clip-text mb-1">
              MiniMax Agent
            </h1>
            <p className="text-cyber-light text-sm font-medium">
              نظام التداول الذكي المتقدم • 15+ مؤشر تقني • ذكاء اصطناعي
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
          {/* AI Status */}
          <div className="bg-glass-purple rounded-lg p-3 border border-ai-primary/30">
            <div className="text-right">
              <div className="text-white/90 text-xs font-medium mb-1">
                حالة الذكاء الاصطناعي
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-2 h-2 bg-accent-neon rounded-full animate-pulse"></div>
                <span className="text-accent-neon text-sm font-bold">نشط ومتصل</span>
              </div>
            </div>
          </div>
          
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-accent-cyan to-transparent"></div>
          
          {/* Market Status */}
          <div className="bg-glass-cyber rounded-lg p-3 border border-secondary/30">
            <div className="text-right">
              <div className="text-white/90 text-xs font-medium mb-1">
                حالة السوق العالمي
              </div>
              <div className="flex items-center space-x-2 rtl:space-x-reverse">
                <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                <span className="text-success text-sm font-bold">24/7 مفتوح</span>
              </div>
            </div>
          </div>
          
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-accent-purple to-transparent"></div>
          
          {/* Version Info */}
          <div className="bg-glass-light rounded-lg p-3 border border-primary/30">
            <div className="text-right">
              <div className="text-white/90 text-xs font-medium mb-1">
                إصدار النظام
              </div>
              <div className="text-primary text-sm font-bold">
                v2.0 Advanced
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-1 bg-gradient-accent opacity-60 blur-sm"></div>
    </header>
  )
}

export default Header