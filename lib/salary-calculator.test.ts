import { describe, it, expect } from 'vitest';
import {
  calculateHoursWorked,
  calculateDailyEarnings,
  calculateMonthlySummary,
  calculateProjectedMonthly,
  getMultiplier,
  formatCurrency,
  formatHours,
  WorkEntry,
} from './salary-calculator';

describe('Salary Calculator - Malaysian Labor Law', () => {
  describe('getMultiplier', () => {
    it('should return 1.0 for normal day', () => {
      expect(getMultiplier('normal')).toBe(1.0);
    });

    it('should return 2.0 for rest day', () => {
      expect(getMultiplier('rest_day')).toBe(2.0);
    });

    it('should return 3.0 for public holiday', () => {
      expect(getMultiplier('public_holiday')).toBe(3.0);
    });
  });

  describe('calculateHoursWorked', () => {
    it('should calculate 8 hours with no break', () => {
      const hours = calculateHoursWorked('09:00', '17:00', 0);
      expect(hours).toBe(8);
    });

    it('should subtract break time', () => {
      const hours = calculateHoursWorked('09:00', '17:00', 60);
      expect(hours).toBe(7);
    });

    it('should handle 30-minute break', () => {
      const hours = calculateHoursWorked('09:00', '17:00', 30);
      expect(hours).toBe(7.5);
    });

    it('should handle overnight shifts', () => {
      const hours = calculateHoursWorked('23:00', '07:00', 0);
      expect(hours).toBe(8);
    });

    it('should handle minute-level precision', () => {
      const hours = calculateHoursWorked('09:30', '17:45', 45);
      expect(Math.round(hours * 100) / 100).toBe(7.5);
    });
  });

  describe('calculateDailyEarnings', () => {
    const baseEntry: WorkEntry = {
      date: '2024-01-15',
      startTime: '09:00',
      endTime: '17:00',
      breakMinutes: 60,
      hourlyRate: 15,
      workType: 'normal',
    };

    it('should calculate normal day earnings correctly', () => {
      const calculation = calculateDailyEarnings(baseEntry);
      expect(calculation.hoursWorked).toBe(7);
      expect(calculation.multiplier).toBe(1.0);
      expect(calculation.dailyEarnings).toBe(105); // 7 * 15 * 1.0
    });

    it('should calculate rest day earnings with 2.0x multiplier', () => {
      const entry = { ...baseEntry, workType: 'rest_day' as const };
      const calculation = calculateDailyEarnings(entry);
      expect(calculation.multiplier).toBe(2.0);
      expect(calculation.dailyEarnings).toBe(210); // 7 * 15 * 2.0
    });

    it('should calculate public holiday earnings with 3.0x multiplier', () => {
      const entry = { ...baseEntry, workType: 'public_holiday' as const };
      const calculation = calculateDailyEarnings(entry);
      expect(calculation.multiplier).toBe(3.0);
      expect(calculation.dailyEarnings).toBe(315); // 7 * 15 * 3.0
    });

    it('should handle different hourly rates', () => {
      const entry = { ...baseEntry, hourlyRate: 20 };
      const calculation = calculateDailyEarnings(entry);
      expect(calculation.dailyEarnings).toBe(140); // 7 * 20 * 1.0
    });
  });

  describe('calculateMonthlySummary', () => {
    const entries: WorkEntry[] = [
      {
        date: '2024-01-01',
        startTime: '09:00',
        endTime: '17:00',
        breakMinutes: 60,
        hourlyRate: 15,
        workType: 'normal',
      },
      {
        date: '2024-01-06',
        startTime: '09:00',
        endTime: '17:00',
        breakMinutes: 60,
        hourlyRate: 15,
        workType: 'rest_day',
      },
      {
        date: '2024-01-31',
        startTime: '09:00',
        endTime: '17:00',
        breakMinutes: 60,
        hourlyRate: 15,
        workType: 'public_holiday',
      },
    ];

    it('should sum up all hours by work type', () => {
      const summary = calculateMonthlySummary(entries, '2024-01');
      expect(summary.normalHours).toBe(7);
      expect(summary.restDayHours).toBe(7);
      expect(summary.publicHolidayHours).toBe(7);
      expect(summary.totalHours).toBe(21);
    });

    it('should calculate earnings by work type', () => {
      const summary = calculateMonthlySummary(entries, '2024-01');
      expect(summary.normalEarnings).toBe(105); // 7 * 15 * 1.0
      expect(summary.restDayEarnings).toBe(210); // 7 * 15 * 2.0
      expect(summary.publicHolidayEarnings).toBe(315); // 7 * 15 * 3.0
      expect(summary.totalEarnings).toBe(630);
    });

    it('should filter entries by month', () => {
      const allEntries = [
        ...entries,
        {
          date: '2024-02-01',
          startTime: '09:00',
          endTime: '17:00',
          breakMinutes: 60,
          hourlyRate: 15,
          workType: 'normal' as const,
        },
      ];

      const summary = calculateMonthlySummary(allEntries, '2024-01');
      expect(summary.month).toBe('2024-01');
      expect(summary.totalHours).toBe(21);
    });
  });

  describe('formatCurrency', () => {
    it('should format currency with RM prefix', () => {
      expect(formatCurrency(100)).toBe('RM 100.00');
    });

    it('should handle decimal values', () => {
      expect(formatCurrency(105.5)).toBe('RM 105.50');
    });

    it('should handle zero', () => {
      expect(formatCurrency(0)).toBe('RM 0.00');
    });
  });

  describe('formatHours', () => {
    it('should format whole hours', () => {
      expect(formatHours(8)).toBe('8h 0m');
    });

    it('should format hours with minutes', () => {
      expect(formatHours(7.5)).toBe('7h 30m');
    });

    it('should format fractional hours', () => {
      expect(formatHours(7.75)).toBe('7h 45m');
    });
  });
});
