import { describe, it, expect, beforeEach } from 'vitest';

// Setup global __DEV__
(global as any).__DEV__ = false;

describe('Advanced Features Tests', () => {
  describe('Time Conversion (12-hour to 24-hour)', () => {
    const convertTo24Hour = (hour: number, minute: number, period: 'AM' | 'PM'): string => {
      let h = hour;
      if (period === 'PM' && h !== 12) {
        h += 12;
      } else if (period === 'AM' && h === 12) {
        h = 0;
      }
      return `${h.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
    };

    it('should convert 9:00 AM to 09:00', () => {
      expect(convertTo24Hour(9, 0, 'AM')).toBe('09:00');
    });

    it('should convert 12:00 PM to 12:00', () => {
      expect(convertTo24Hour(12, 0, 'PM')).toBe('12:00');
    });

    it('should convert 5:30 PM to 17:30', () => {
      expect(convertTo24Hour(5, 30, 'PM')).toBe('17:30');
    });

    it('should convert 12:00 AM to 00:00', () => {
      expect(convertTo24Hour(12, 0, 'AM')).toBe('00:00');
    });

    it('should convert 12:45 AM to 00:45', () => {
      expect(convertTo24Hour(12, 45, 'AM')).toBe('00:45');
    });
  });

  describe('Currency Conversion', () => {
    const CURRENCY_RATES: Record<string, number> = {
      MYR: 1,
      PKR: 29.5,
      INR: 20.2,
      BDT: 25.8,
      THB: 12.8,
      SGD: 0.35,
      USD: 0.22,
    };

    const convertCurrency = (amountInMYR: number, targetCurrency: string): number => {
      const rate = CURRENCY_RATES[targetCurrency] || 1;
      return amountInMYR * rate;
    };

    it('should convert MYR to PKR', () => {
      const result = convertCurrency(100, 'PKR');
      expect(result).toBe(2950);
    });

    it('should convert MYR to INR', () => {
      const result = convertCurrency(100, 'INR');
      expect(result).toBe(2020);
    });

    it('should convert MYR to BDT', () => {
      const result = convertCurrency(100, 'BDT');
      expect(result).toBe(2580);
    });

    it('should convert MYR to SGD', () => {
      const result = convertCurrency(100, 'SGD');
      expect(result).toBe(35);
    });

    it('should convert MYR to USD', () => {
      const result = convertCurrency(100, 'USD');
      expect(result).toBe(22);
    });

    it('should handle zero amount', () => {
      expect(convertCurrency(0, 'PKR')).toBe(0);
    });

    it('should handle unknown currency', () => {
      expect(convertCurrency(100, 'XYZ')).toBe(100);
    });
  });

  describe('Work Hours Calculation with Break', () => {
    const calculateHours = (
      startHour: number,
      startMin: number,
      endHour: number,
      endMin: number,
      breakMinutes: number,
    ): number => {
      let hours = endHour - startHour + (endMin - startMin) / 60;
      if (hours < 0) hours += 24;
      return Math.max(0, hours - breakMinutes / 60);
    };

    it('should calculate 8 hours with no break', () => {
      const hours = calculateHours(9, 0, 17, 0, 0);
      expect(hours).toBe(8);
    });

    it('should calculate 7.5 hours with 30-minute break', () => {
      const hours = calculateHours(9, 0, 17, 0, 30);
      expect(hours).toBe(7.5);
    });

    it('should calculate 7 hours with 60-minute break', () => {
      const hours = calculateHours(9, 0, 17, 0, 60);
      expect(hours).toBe(7);
    });

    it('should handle overnight shift', () => {
      const hours = calculateHours(22, 0, 6, 0, 0);
      expect(hours).toBe(8);
    });

    it('should handle minutes correctly', () => {
      const hours = calculateHours(9, 30, 17, 45, 0);
      expect(hours).toBeCloseTo(8.25, 2);
    });
  });

  describe('Theme Mode Management', () => {
    const shouldUseDarkMode = (themeMode: 'light' | 'dark' | 'system', systemIsDark: boolean): boolean => {
      if (themeMode === 'dark') return true;
      if (themeMode === 'light') return false;
      return systemIsDark;
    };

    it('should use dark mode when explicitly set', () => {
      expect(shouldUseDarkMode('dark', false)).toBe(true);
    });

    it('should use light mode when explicitly set', () => {
      expect(shouldUseDarkMode('light', true)).toBe(false);
    });

    it('should follow system preference when set to system', () => {
      expect(shouldUseDarkMode('system', true)).toBe(true);
      expect(shouldUseDarkMode('system', false)).toBe(false);
    });
  });

  describe('Date Formatting', () => {
    const formatDate = (dateString: string): string => {
      const date = new Date(dateString);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      if (date.toDateString() === today.toDateString()) {
        return 'Today';
      } else if (date.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
      }

      return date.toLocaleDateString('en-MY', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    it('should format today as Today', () => {
      const today = new Date().toISOString();
      expect(formatDate(today)).toBe('Today');
    });

    it('should format yesterday as Yesterday', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      expect(formatDate(yesterday.toISOString())).toBe('Yesterday');
    });

    it('should format past dates with date information', () => {
      const pastDate = '2024-01-01';
      const result = formatDate(pastDate);
      expect(result).toMatch(/\d+/);
    });
  });

  describe('Work Type Multiplier', () => {
    const getMultiplier = (workType: string): number => {
      switch (workType) {
        case 'normal':
          return 1.0;
        case 'rest_day':
          return 2.0;
        case 'public_holiday':
          return 3.0;
        default:
          return 1.0;
      }
    };

    it('should return 1.0 for normal day', () => {
      expect(getMultiplier('normal')).toBe(1.0);
    });

    it('should return 2.0 for rest day', () => {
      expect(getMultiplier('rest_day')).toBe(2.0);
    });

    it('should return 3.0 for public holiday', () => {
      expect(getMultiplier('public_holiday')).toBe(3.0);
    });

    it('should return 1.0 for unknown type', () => {
      expect(getMultiplier('unknown')).toBe(1.0);
    });
  });

  describe('Earnings Calculation', () => {
    const calculateEarnings = (hours: number, hourlyRate: number, multiplier: number): number => {
      return hours * hourlyRate * multiplier;
    };

    it('should calculate normal day earnings', () => {
      const earnings = calculateEarnings(8, 15, 1.0);
      expect(earnings).toBe(120);
    });

    it('should calculate rest day earnings with 2x multiplier', () => {
      const earnings = calculateEarnings(8, 15, 2.0);
      expect(earnings).toBe(240);
    });

    it('should calculate public holiday earnings with 3x multiplier', () => {
      const earnings = calculateEarnings(8, 15, 3.0);
      expect(earnings).toBe(360);
    });

    it('should handle fractional hours', () => {
      const earnings = calculateEarnings(7.5, 15, 1.0);
      expect(earnings).toBe(112.5);
    });

    it('should handle different hourly rates', () => {
      const earnings = calculateEarnings(8, 25, 1.0);
      expect(earnings).toBe(200);
    });
  });
});
