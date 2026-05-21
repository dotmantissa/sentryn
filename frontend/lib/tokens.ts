export const tokens = {
  colors: {
    bg: '#E9F1ED',
    bgCard: '#FFFFFF',
    bgDark: '#132218',
    text: '#141F1A',
    textMuted: '#4D6359',
    textFaint: '#8AA49B',
    accent: '#2D6A4F',
    accentLight: '#D4EAE0',
    accentMid: '#4D9A78',
    cta: '#1A3D2E',
    ctaHover: '#0F2A1F',
  },
  feed: {
    reasoning: { bg: '#F0F7FF', border: '#5B9FD4' },
    tool: { bg: '#FAF5FF', border: '#9B72CF' },
    payment: { bg: '#F0FBF5', border: '#4CAF82' },
    complete: { bg: '#F0FBF5', border: '#2D6A4F' },
    error: { bg: '#FEF2F2', border: '#E57373' },
    balance: { bg: 'var(--bg)', border: 'var(--border-card)' },
  },
  pricingModel: {
    PerCall: { bg: '#FAF5FF', color: '#7B5CF0' },
    PerSecond: { bg: '#E8F0FF', color: '#3B6AD4' },
    FlatFee: { bg: '#FFF3E8', color: '#C06020' },
    PerMB: { bg: '#E8FAF5', color: '#0E7A5B' },
  },
  budget: {
    safe: '#4D9A78',
    warn: '#E6A817',
    danger: '#D94F4F',
  },
} as const;
