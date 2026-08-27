export type ThemeMode = 'dark' | 'light' | 'system';
export type AccentColor = 'emerald' | 'cyan' | 'purple' | 'amber' | 'blue';

export interface AppSettings {
  theme: ThemeMode;
  accentColor: AccentColor;
  dashboardRefreshInterval: number; // in seconds: 1, 5, 10, 30, 0 for manual
  demoMode: {
    simulateTraffic: boolean;
    simulateDriftAlerts: boolean;
    errorInjectionRatePct: number;
    latencySpikeMultiplier: number;
  };
  accessibility: {
    reducedMotion: boolean;
    highContrast: boolean;
    largeFont: boolean;
    screenReaderOptimized: boolean;
  };
}
