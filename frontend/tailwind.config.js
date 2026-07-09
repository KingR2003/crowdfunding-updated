/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware color variables
        'theme-bg-primary': 'var(--bg-primary)',
        'theme-bg-secondary': 'var(--bg-secondary)',
        'theme-bg-tertiary': 'var(--bg-tertiary)',
        'theme-bg-card': 'var(--bg-card)',
        'theme-bg-overlay': 'var(--bg-overlay)',
        
        'theme-text-primary': 'var(--text-primary)',
        'theme-text-secondary': 'var(--text-secondary)',
        'theme-text-tertiary': 'var(--text-tertiary)',
        'theme-text-muted': 'var(--text-muted)',
        
        'theme-border-primary': 'var(--border-primary)',
        'theme-border-secondary': 'var(--border-secondary)',
        'theme-border-tertiary': 'var(--border-tertiary)',
      },
      boxShadow: {
        'theme-primary': 'var(--shadow-primary)',
        'theme-secondary': 'var(--shadow-secondary)',
        'theme-glow': 'var(--shadow-glow)',
      },
      backgroundImage: {
        'theme-gradient-primary': 'var(--gradient-primary)',
        'theme-gradient-secondary': 'var(--gradient-secondary)',
        'theme-gradient-accent': 'var(--gradient-accent)',
        'theme-gradient-gold': 'var(--gradient-gold)',
      }
    },
  },
  plugins: [],
};
