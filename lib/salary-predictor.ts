import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkEntry } from './salary-calculator';

export interface SalaryForecast {
  month: string;
  predictedEarnings: number;
  predictedHours: number;
  confidence: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  breakdown: {
    normalDayEarnings: number;
    restDayEarnings: number;
    publicHolidayEarnings: number;
  };
}

export interface MalaysianPublicHoliday {
  date: string;
  name: string;
  state?: string;
}

const MALAYSIAN_PUBLIC_HOLIDAYS_2024: MalaysianPublicHoliday[] = [
  { date: '2024-01-01', name: 'New Year Day' },
  { date: '2024-02-01', name: 'Federal Territory Day' },
  { date: '2024-02-10', name: 'Chinese New Year' },
  { date: '2024-02-11', name: 'Chinese New Year (replacement)' },
  { date: '2024-03-28', name: 'Nuzul Al-Quran' },
  { date: '2024-04-10', name: 'Hari Raya Aidilfitri' },
  { date: '2024-04-11', name: 'Hari Raya Aidilfitri (replacement)' },
  { date: '2024-05-01', name: 'Labour Day' },
  { date: '2024-05-22', name: 'Wesak Day' },
  { date: '2024-06-03', name: 'Agong Birthday' },
  { date: '2024-06-17', name: 'Hari Raya Aidiladha' },
  { date: '2024-07-07', name: 'Awal Muharram' },
  { date: '2024-08-31', name: 'National Day' },
  { date: '2024-09-16', name: 'Malaysia Day' },
  { date: '2024-09-18', name: 'Prophet Muhammad Birthday' },
  { date: '2024-10-24', name: 'Deepavali' },
  { date: '2024-12-25', name: 'Christmas Day' },
];

/**
 * Get public holidays for a given month
 */
export function getPublicHolidaysForMonth(year: number, month: number): MalaysianPublicHoliday[] {
  return MALAYSIAN_PUBLIC_HOLIDAYS_2024.filter((holiday) => {
    const [h_year, h_month] = holiday.date.split('-').map(Number);
    return h_year === year && h_month === month;
  });
}

/**
 * Calculate hours worked from start and end time
 */
function calculateHours(startTime: string, endTime: string, breakMinutes: number): number {
  const [startH, startM] = startTime.split(':').map(Number);
  const [endH, endM] = endTime.split(':').map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  const totalMinutes = endMinutes - startMinutes - breakMinutes;
  return Math.max(0, totalMinutes / 60);
}

/**
 * Calculate average daily earnings from work entries
 */
function calculateAverageDailyEarnings(entries: WorkEntry[], hourlyRate: number): number {
  if (entries.length === 0) return 0;

  const totalEarnings = entries.reduce((sum, entry) => {
    const multiplier =
      entry.workType === 'normal' ? 1.0 : entry.workType === 'rest_day' ? 2.0 : 3.0;
    const hours = calculateHours(entry.startTime, entry.endTime, entry.breakMinutes);
    return sum + hours * entry.hourlyRate * multiplier;
  }, 0);

  return totalEarnings / entries.length;
}

/**
 * Calculate average hours worked per day
 */
function calculateAverageHoursPerDay(entries: WorkEntry[]): number {
  if (entries.length === 0) return 0;
  const totalHours = entries.reduce((sum, entry) => {
    return sum + calculateHours(entry.startTime, entry.endTime, entry.breakMinutes);
  }, 0);
  return totalHours / entries.length;
}

/**
 * Predict salary for next month
 */
export async function predictNextMonthSalary(
  entries: WorkEntry[],
  hourlyRate: number
): Promise<SalaryForecast> {
  try {
    // Get last 6 months of data
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const recentEntries = entries.filter((entry) => {
      const entryDate = new Date(entry.date);
      return entryDate >= sixMonthsAgo;
    });

    if (recentEntries.length === 0) {
      return {
        month: getNextMonth(),
        predictedEarnings: 0,
        predictedHours: 0,
        confidence: 0,
        trend: 'stable',
        breakdown: {
          normalDayEarnings: 0,
          restDayEarnings: 0,
          publicHolidayEarnings: 0,
        },
      };
    }

    // Calculate averages
    const avgDailyEarnings = calculateAverageDailyEarnings(recentEntries, hourlyRate);
    const avgHoursPerDay = calculateAverageHoursPerDay(recentEntries);

    // Get next month's public holidays
    const nextDate = new Date();
    nextDate.setMonth(nextDate.getMonth() + 1);
    const publicHolidays = getPublicHolidaysForMonth(nextDate.getFullYear(), nextDate.getMonth() + 1);

    // Estimate working days (assume 26 working days per month)
    const estimatedWorkingDays = 26 - publicHolidays.length;

    // Calculate breakdown
    const normalDayCount = Math.ceil(estimatedWorkingDays * 0.7);
    const restDayCount = Math.ceil(estimatedWorkingDays * 0.2);
    const publicHolidayCount = publicHolidays.length;

    const normalDayEarnings = normalDayCount * avgHoursPerDay * hourlyRate * 1.0;
    const restDayEarnings = restDayCount * avgHoursPerDay * hourlyRate * 2.0;
    const publicHolidayEarnings = publicHolidayCount * avgHoursPerDay * hourlyRate * 3.0;

    const totalPredictedEarnings = normalDayEarnings + restDayEarnings + publicHolidayEarnings;
    const totalPredictedHours = estimatedWorkingDays * avgHoursPerDay;

    // Calculate trend
    const monthlyEarnings = getMonthlyEarnings(recentEntries, hourlyRate);
    let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
    if (monthlyEarnings.length >= 2) {
      const recent = monthlyEarnings[monthlyEarnings.length - 1];
      const previous = monthlyEarnings[monthlyEarnings.length - 2];
      if (recent > previous * 1.1) {
        trend = 'increasing';
      } else if (recent < previous * 0.9) {
        trend = 'decreasing';
      }
    }

    // Calculate confidence (higher with more data)
    const confidence = Math.min(0.95, 0.5 + (recentEntries.length / 180) * 0.45);

    return {
      month: getNextMonth(),
      predictedEarnings: Math.round(totalPredictedEarnings),
      predictedHours: Math.round(totalPredictedHours),
      confidence: Math.round(confidence * 100) / 100,
      trend,
      breakdown: {
        normalDayEarnings: Math.round(normalDayEarnings),
        restDayEarnings: Math.round(restDayEarnings),
        publicHolidayEarnings: Math.round(publicHolidayEarnings),
      },
    };
  } catch (error) {
    console.error('Failed to predict salary:', error);
    throw error;
  }
}

/**
 * Get monthly earnings breakdown
 */
function getMonthlyEarnings(entries: WorkEntry[], hourlyRate: number): number[] {
  const monthlyMap = new Map<string, number>();

  entries.forEach((entry) => {
    const [year, month] = entry.date.substring(0, 7).split('-');
    const monthKey = `${year}-${month}`;

    const multiplier =
      entry.workType === 'normal' ? 1.0 : entry.workType === 'rest_day' ? 2.0 : 3.0;
    const hours = calculateHours(entry.startTime, entry.endTime, entry.breakMinutes);
    const earnings = hours * entry.hourlyRate * multiplier;

    monthlyMap.set(monthKey, (monthlyMap.get(monthKey) || 0) + earnings);
  });

  return Array.from(monthlyMap.values()).sort((a, b) => a - b);
}

/**
 * Get next month string
 */
function getNextMonth(): string {
  const next = new Date();
  next.setMonth(next.getMonth() + 1);
  return next.toISOString().substring(0, 7);
}

/**
 * Predict salary for multiple months
 */
export async function predictMultipleMonths(
  entries: WorkEntry[],
  hourlyRate: number,
  months: number = 3
): Promise<SalaryForecast[]> {
  const forecasts: SalaryForecast[] = [];

  for (let i = 0; i < months; i++) {
    const forecast = await predictNextMonthSalary(entries, hourlyRate);
    forecasts.push(forecast);
  }

  return forecasts;
}

/**
 * Get salary prediction statistics
 */
export async function getPredictionStatistics(
  entries: WorkEntry[],
  hourlyRate: number
): Promise<{
  averageMonthlyEarnings: number;
  minMonthlyEarnings: number;
  maxMonthlyEarnings: number;
  standardDeviation: number;
  growthTrend: number;
}> {
  try {
    const monthlyEarnings = getMonthlyEarnings(entries, hourlyRate);

    if (monthlyEarnings.length === 0) {
      return {
        averageMonthlyEarnings: 0,
        minMonthlyEarnings: 0,
        maxMonthlyEarnings: 0,
        standardDeviation: 0,
        growthTrend: 0,
      };
    }

    const average = monthlyEarnings.reduce((a, b) => a + b, 0) / monthlyEarnings.length;
    const min = Math.min(...monthlyEarnings);
    const max = Math.max(...monthlyEarnings);

    // Calculate standard deviation
    const variance =
      monthlyEarnings.reduce((sum, val) => sum + Math.pow(val - average, 2), 0) /
      monthlyEarnings.length;
    const stdDev = Math.sqrt(variance);

    // Calculate growth trend
    let growthTrend = 0;
    if (monthlyEarnings.length >= 2) {
      const recent = monthlyEarnings.slice(-3);
      const older = monthlyEarnings.slice(0, 3);
      const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
      const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
      growthTrend = ((recentAvg - olderAvg) / olderAvg) * 100;
    }

    return {
      averageMonthlyEarnings: Math.round(average),
      minMonthlyEarnings: Math.round(min),
      maxMonthlyEarnings: Math.round(max),
      standardDeviation: Math.round(stdDev),
      growthTrend: Math.round(growthTrend * 100) / 100,
    };
  } catch (error) {
    console.error('Failed to get prediction statistics:', error);
    throw error;
  }
}
