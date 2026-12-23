
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
            sans: ['Inter', 'system-ui', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace']
          },
          colors: {
            navy: { 950: '#071021', 900: '#0B162C', 800: '#10203F', 700: '#1B325E' },
            gold: { 400: '#F2C96B', 500: '#D4A843', 600: '#B08729' },
            tele: { safe: '#10B981', warn: '#F59E0B', crit: '#EF4444', ai: '#06B6D4' }
          }
        }
      }
    };
  