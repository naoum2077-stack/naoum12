/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				
				// Dark Mode First - Professional Trading Colors
				terminal: {
					black: '#000000',
					dark: '#0a0a0a',
					gray: '#1a1a1a',
					light: '#2a2a2a',
				},
				
				// Trading Neon Colors - Bloomberg/Terminal Style
				neon: {
					green: '#00FF00',
					red: '#FF3366',
					blue: '#0080FF',
					cyan: '#00FFFF',
					yellow: '#FFFF00',
					orange: '#FF9900',
					purple: '#8B5CF6',
					magenta: '#FF00FF',
				},
				
				// Professional Glass Effects - Dark Background
				glass: {
					dark: 'rgba(0, 0, 0, 0.7)',
					medium: 'rgba(10, 10, 10, 0.8)',
					light: 'rgba(26, 26, 26, 0.6)',
					border: 'rgba(51, 51, 51, 0.5)',
					hover: 'rgba(42, 42, 42, 0.8)',
					green: 'rgba(0, 255, 0, 0.1)',
					red: 'rgba(255, 51, 102, 0.1)',
					blue: 'rgba(0, 128, 255, 0.1)',
					cyan: 'rgba(0, 255, 255, 0.1)',
				},
				
				// Market Signals
				market: {
					bull: '#00FF00',
					bear: '#FF3366',
					neutral: '#00FFFF',
					up: '#00FF00',
					down: '#FF3366',
					sideways: '#FFFF00',
				},
				
				// Trading Status
				status: {
					online: '#00FF00',
					offline: '#FF3366',
					warning: '#FFFF00',
					pending: '#FF9900',
				},
				
				// Professional Gradient Colors
				cyber: {
					blue: '#0080FF',
					dark: '#004080',
					light: '#40A0FF',
					neon: '#00FFFF',
				},
				
				primary: {
					DEFAULT: '#0080FF', // Professional Blue
					dark: '#0066CC',
					light: '#3399FF',
					foreground: '#ffffff',
				},
				
				secondary: {
					DEFAULT: '#00FF00', // Trading Green
					dark: '#00CC00',
					light: '#40FF40',
					foreground: '#000000',
				},
				
				accent: {
					cyan: '#00FFFF',
					purple: '#8B5CF6',
					neon: '#00FF00',
					magenta: '#FF00FF',
					red: '#FF3366',
					yellow: '#FFFF00',
					orange: '#FF9900',
					foreground: '#ffffff',
				},
				
				success: '#00FF00',
				danger: '#FF3366',
				warning: '#FFFF00',
				info: '#00FFFF',
				
				ai: {
					primary: '#8B5CF6',
					secondary: '#00FFFF',
					accent: '#FF00FF',
				},
			},
			borderRadius: {
				terminal: '4px',
				glass: '8px',
				lg: '12px',
				md: '8px',
				sm: '4px',
			},
			backdropBlur: {
				glass: '20px',
				xs: '2px',
			},
			backgroundImage: {
				// Professional Trading Gradients
				'gradient-terminal': 'linear-gradient(135deg, #000000 0%, #0a0a0a 50%, #1a1a1a 100%)',
				'gradient-bull': 'linear-gradient(135deg, #00FF00 0%, #00CC00 100%)',
				'gradient-bear': 'linear-gradient(135deg, #FF3366 0%, #CC0022 100%)',
				'gradient-neutral': 'linear-gradient(135deg, #00FFFF 0%, #00CCCC 100%)',
				
				// Trading Platform Gradients
				'gradient-primary': 'linear-gradient(135deg, #0080FF 0%, #8B5CF6 50%, #FF00FF 100%)',
				'gradient-secondary': 'linear-gradient(135deg, #00FFFF 0%, #8B5CF6 100%)',
				'gradient-accent': 'linear-gradient(135deg, #00FF00 0%, #00FFFF 100%)',
				'gradient-cyber': 'linear-gradient(45deg, #00FFFF, #0080FF, #8B5CF6, #FF00FF)',
				'gradient-ai': 'linear-gradient(90deg, #8B5CF6, #00FFFF, #8B5CF6)',
				'gradient-profit': 'linear-gradient(45deg, #00FF00, #40FF40)',
				'gradient-loss': 'linear-gradient(45deg, #FF3366, #FF6688)',
			},
			boxShadow: {
				// Professional Trading Shadows
				'terminal': '0 4px 12px rgba(0, 0, 0, 0.8)',
				'terminal-hover': '0 6px 20px rgba(0, 0, 0, 0.9)',
				'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
				'glow-green': '0 0 30px rgba(0, 255, 0, 0.6)',
				'glow-red': '0 0 30px rgba(255, 51, 102, 0.6)',
				'glow-blue': '0 0 30px rgba(0, 128, 255, 0.6)',
				'glow-cyan': '0 0 30px rgba(0, 255, 255, 0.6)',
				'glow-purple': '0 0 30px rgba(139, 92, 246, 0.6)',
				'glow-ai': '0 0 40px rgba(255, 0, 255, 0.4)',
				'cyber': '0 0 20px rgba(0, 128, 255, 0.5)',
				'neon': '0 0 25px rgba(0, 255, 0, 0.4)',
				'profit': '0 0 20px rgba(0, 255, 0, 0.5)',
				'loss': '0 0 20px rgba(255, 51, 102, 0.5)',
			},
			fontFamily: {
				'trading': ['Courier New', 'Monaco', 'Consolas', 'monospace'],
				'terminal': ['Courier New', 'Monaco', 'Consolas', 'monospace'],
			},
			fontSize: {
				'trading-xs': ['11px', { lineHeight: '1.2', letterSpacing: '0.5px' }],
				'trading-sm': ['12px', { lineHeight: '1.3', letterSpacing: '0.5px' }],
				'trading-base': ['14px', { lineHeight: '1.4', letterSpacing: '0.25px' }],
				'trading-lg': ['16px', { lineHeight: '1.5' }],
				'trading-xl': ['18px', { lineHeight: '1.6' }],
				'trading-2xl': ['24px', { lineHeight: '1.2', fontWeight: '700' }],
				'trading-3xl': ['32px', { lineHeight: '1.1', fontWeight: '700' }],
			},
			keyframes: {
				'pulse-glow': {
					'0%, 100%': { boxShadow: '0 0 30px rgba(0, 255, 255, 0.6)' },
					'50%': { boxShadow: '0 0 60px rgba(0, 255, 255, 0.9)' },
				},
				'pulse-glow-green': {
					'0%, 100%': { boxShadow: '0 0 20px rgba(0, 255, 0, 0.6)' },
					'50%': { boxShadow: '0 0 40px rgba(0, 255, 0, 0.9)' },
				},
				'pulse-glow-red': {
					'0%, 100%': { boxShadow: '0 0 20px rgba(255, 51, 102, 0.6)' },
					'50%': { boxShadow: '0 0 40px rgba(255, 51, 102, 0.9)' },
				},
				'terminal-pulse': {
					'0%, 100%': { 
						boxShadow: '0 0 10px rgba(0, 255, 0, 0.3)',
						transform: 'scale(1)'
					},
					'50%': { 
						boxShadow: '0 0 30px rgba(0, 255, 0, 0.7)',
						transform: 'scale(1.02)'
					},
				},
				'profit-glow': {
					'0%, 100%': { boxShadow: '0 0 10px rgba(0, 255, 0, 0.3)' },
					'50%': { boxShadow: '0 0 30px rgba(0, 255, 0, 0.7)' },
				},
				'loss-pulse': {
					'0%, 100%': { boxShadow: '0 0 10px rgba(255, 51, 102, 0.3)' },
					'50%': { boxShadow: '0 0 30px rgba(255, 51, 102, 0.7)' },
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(10px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
				'countdown': {
					'0%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(1.1)' },
					'100%': { transform: 'scale(1)' },
				},
				'ai-pulse': {
					'0%, 100%': { 
						boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)',
						borderColor: 'rgba(139, 92, 246, 0.5)'
					},
					'50%': { 
						boxShadow: '0 0 40px rgba(255, 0, 255, 0.8)',
						borderColor: 'rgba(255, 0, 255, 0.8)'
					},
				},
				'cyber-scan': {
					'0%': { transform: 'translateX(-100%)' },
					'100%': { transform: 'translateX(100%)' },
				},
				'price-flash-up': {
					'0%': { background: 'transparent' },
					'50%': { background: 'rgba(0, 255, 0, 0.3)' },
					'100%': { background: 'transparent' },
				},
				'price-flash-down': {
					'0%': { background: 'transparent' },
					'50%': { background: 'rgba(255, 51, 102, 0.3)' },
					'100%': { background: 'transparent' },
				},
			},
			animation: {
				'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
				'pulse-glow-green': 'pulse-glow-green 2s ease-in-out infinite',
				'pulse-glow-red': 'pulse-glow-red 2s ease-in-out infinite',
				'terminal-pulse': 'terminal-pulse 3s ease-in-out infinite',
				'profit-glow': 'profit-glow 2s ease-in-out infinite',
				'loss-pulse': 'loss-pulse 2s ease-in-out infinite',
				'fade-in': 'fade-in 0.3s ease-out',
				'countdown': 'countdown 1s ease-in-out',
				'ai-pulse': 'ai-pulse 3s ease-in-out infinite',
				'cyber-scan': 'cyber-scan 2s linear infinite',
				'price-flash-up': 'price-flash-up 0.5s ease-out',
				'price-flash-down': 'price-flash-down 0.5s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}