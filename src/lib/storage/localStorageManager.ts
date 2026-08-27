import { AppSettings } from '@/types/settings';

const SETTINGS_KEY = 'ml_systems_app_settings_v1';
const EXPERIMENTS_KEY = 'ml_systems_experiments_v1';

export const DEFAULT_SETTINGS: AppSettings = {
  theme: 'dark',
  accentColor: 'emerald',
  dashboardRefreshInterval: 5,
  demoMode: {
    simulateTraffic: true,
    simulateDriftAlerts: false,
    errorInjectionRatePct: 0.1,
    latencySpikeMultiplier: 1.0,
  },
  accessibility: {
    reducedMotion: false,
    highContrast: false,
    largeFont: false,
    screenReaderOptimized: false,
  },
};

export function getStoredSettings(): AppSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch (e) {
    console.warn('Failed to parse app settings from localStorage', e);
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save app settings to localStorage', e);
  }
}

export function clearAllLocalState(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(SETTINGS_KEY);
    localStorage.removeItem(EXPERIMENTS_KEY);
  } catch (e) {
    console.error('Failed to clear local state', e);
  }
}
