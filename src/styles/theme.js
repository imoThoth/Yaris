// Design tokens and theme configuration
export const theme = {
  colors: {
    electricBlue: '#00d4ff',
    deepBlue: '#0047ab',
    midnight: '#0a0e27',
    black: '#000000',
    white: '#ffffff',
    gray: {
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      700: '#374151',
      800: '#1f2937',
    },
  },
  
  fonts: {
    display: "'Playfair Display', serif",
    body: "'Space Mono', monospace",
  },
  
  fontWeights: {
    normal: 400,
    bold: 700,
    black: 900,
  },
  
  spacing: {
    xs: '0.5rem',
    sm: '1rem',
    md: '1.5rem',
    lg: '2rem',
    xl: '3rem',
    '2xl': '4rem',
    '3xl': '6rem',
  },
  
  borderRadius: {
    sm: '0.375rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
  },
  
  shadows: {
    glow: '0 0 40px rgba(0, 212, 255, 0.3), 0 0 80px rgba(0, 212, 255, 0.2)',
    glowHover: '0 0 30px rgba(0, 212, 255, 0.3)',
  },
  
  transitions: {
    fast: '0.2s ease',
    normal: '0.3s ease',
    slow: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
  
  breakpoints: {
    mobile: '640px',
    tablet: '768px',
    desktop: '1024px',
    wide: '1280px',
  },
};

export default theme;