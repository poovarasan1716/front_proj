export const DEADPOOL_THEME = {
    name: 'deadpool' as const,
    primary: '#E62429',
    secondary: '#1A1A1A',
    accent: '#FF4444',
    background: '#0A0A0A',
    surface: '#1A1A1A',
    surfaceLight: '#2A2A2A',
    text: '#FFFFFF',
    textSecondary: '#B0B0B0',
    gradient: ['#E62429', '#8B0000'],
    glow: 'rgba(230, 36, 41, 0.6)',
    inputBg: '#1A1A1A',
    inputBorder: '#E62429',
    buttonBg: '#E62429',
    buttonText: '#FFFFFF',
    chatBubbleUser: '#E62429',
    chatBubbleBot: '#2A2A2A',
    heroImage: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?w=800&q=80',
    mascotImage: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?w=400&q=80',
  };
  
  export const HACKER_THEME = {
    name: 'hacker' as const,
    primary: '#00FF41',
    secondary: '#0D0D0D',
    accent: '#00D4AA',
    background: '#000000',
    surface: '#0D1117',
    surfaceLight: '#161B22',
    text: '#00FF41',
    textSecondary: '#7EE787',
    gradient: ['#00FF41', '#00D4AA'],
    glow: 'rgba(0, 255, 65, 0.6)',
    inputBg: '#0D1117',
    inputBorder: '#00FF41',
    buttonBg: '#00FF41',
    buttonText: '#000000',
    chatBubbleUser: '#00FF41',
    chatBubbleBot: '#161B22',
    heroImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80',
    mascotImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80',
  };
  
  export type ThemeType = typeof DEADPOOL_THEME | typeof HACKER_THEME;
  export type ThemeName = 'deadpool' | 'hacker';
  