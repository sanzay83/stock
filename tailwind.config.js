module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#000000',
        'bg-card': '#0a0a0a',
        'bg-elevated': '#111111',
        'bg-hover': '#141414',
        border: '#1e1e1e',
        'border-bright': '#2a2a2a',
        green: '#00ff88',
        'green-dim': '#00cc6a',
        'green-glow': 'rgba(0, 255, 136, 0.15)',
        red: '#ff3b3b',
        'red-dim': '#cc2f2f',
        'red-glow': 'rgba(255, 59, 59, 0.15)',
        amber: '#ffcc00',
        'amber-dim': '#cca300',
        blue: '#00aaff',
        purple: '#aa77ff',
        text: '#e0e0e0',
        'text-dim': '#777777',
        'text-bright': '#ffffff',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        inter: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 255, 136, 0.12)',
      },
    },
  },
  plugins: [],
}
