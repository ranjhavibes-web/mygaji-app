import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = 'mygaji_theme_mode';

/**
 * Get the current theme mode
 */
export async function getThemeMode(): Promise<ThemeMode> {
  try {
    const mode = await AsyncStorage.getItem(THEME_KEY);
    return (mode as ThemeMode) || 'system';
  } catch (error) {
    console.error('Failed to get theme mode:', error);
    return 'system';
  }
}

/**
 * Set the theme mode
 */
export async function setThemeMode(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_KEY, mode);
  } catch (error) {
    console.error('Failed to set theme mode:', error);
  }
}

/**
 * Get theme colors based on mode
 */
export function getThemeColors(isDark: boolean) {
  if (isDark) {
    return {
      primary: '#0a7ea4',
      background: '#151718',
      surface: '#1e2022',
      foreground: '#ECEDEE',
      muted: '#9BA1A6',
      border: '#334155',
      success: '#4ADE80',
      warning: '#FBBF24',
      error: '#F87171',
      secondary: '#50C878',
    };
  }

  return {
    primary: '#002366',
    background: '#ffffff',
    surface: '#f5f5f5',
    foreground: '#11181C',
    muted: '#687076',
    border: '#E5E7EB',
    success: '#22C55E',
    warning: '#F59E0B',
    error: '#EF4444',
    secondary: '#50C878',
  };
}

/**
 * Determine if dark mode should be active
 */
export function shouldUseDarkMode(themeMode: ThemeMode, systemIsDark: boolean): boolean {
  if (themeMode === 'dark') return true;
  if (themeMode === 'light') return false;
  return systemIsDark;
}
