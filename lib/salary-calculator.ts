/**
 * Malaysian Labor Law Salary Calculator
 * Based on the Malaysian Employment Act 1955
 * 
 * Overtime Multipliers:
 * - Normal Day: 1.0x (no overtime)
 * - Rest Day: 2.0x (double pay)
 * - Public Holiday: 3.0x (triple pay)
 */

export type WorkType = 'normal' | 'rest_day' | 'public_holiday';

export interface WorkEntry {
  date: string; // ISO date format: YYYY-MM-DD
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  breakMinutes: number; // Break duration in minutes
  workType: WorkType;
  hourlyRate: number; // Hourly rate in RM
}

export interface DailyCalculation {
  date: string;
  hoursWorked: number;
  workType: WorkType;
  multiplier: number;
  dailyEarnings: number;
  hourlyRate: number;
}

export interface MonthlySummary {
  month: string; // YYYY-MM format
  normalHours: number;
  restDayHours: number;
  publicHolidayHours: number;
  totalHours: number;
  normalEarnings: number;
  restDayEarnings: number;
  publicHolidayEarnings: number;
  totalEarnings: number;
  entries: DailyCalculation[];
}

/**
 * Get the overtime multiplier based on work type
 */
export function getMultiplier(workType: WorkType): number {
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
}

/**
 * Calculate hours worked between two times, accounting for breaks
 */
export function calculateHoursWorked(startTime: string, endTime: string, breakMinutes: number = 0): number {
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);

  const startTotalMinutes = startHour * 60 + startMin;
  const endTotalMinutes = endHour * 60 + endMin;

  // Handle case where end time is next day (e.g., 23:00 to 01:00)
  let totalMinutes = endTotalMinutes - startTotalMinutes;
  if (totalMinutes < 0) {
    totalMinutes += 24 * 60; // Add 24 hours
  }

  // Subtract break time
  totalMinutes -= breakMinutes;

  // Ensure at least 0 hours
  return Math.max(0, totalMinutes / 60);
}

/**
 * Calculate daily earnings for a single work entry
 */
export function calculateDailyEarnings(entry: WorkEntry): DailyCalculation {
  const hoursWorked = calculateHoursWorked(entry.startTime, entry.endTime, entry.breakMinutes);
  const multiplier = getMultiplier(entry.workType);
  const dailyEarnings = hoursWorked * entry.hourlyRate * multiplier;

  return {
    date: entry.date,
    hoursWorked,
    workType: entry.workType,
    multiplier,
    dailyEarnings,
    hourlyRate: entry.hourlyRate,
  };
}

/**
 * Calculate monthly summary from work entries
 */
export function calculateMonthlySummary(entries: WorkEntry[], month: string): MonthlySummary {
  const monthEntries = entries.filter((entry) => entry.date.startsWith(month));

  let normalHours = 0;
  let restDayHours = 0;
  let publicHolidayHours = 0;
  let normalEarnings = 0;
  let restDayEarnings = 0;
  let publicHolidayEarnings = 0;

  const dailyCalculations = monthEntries.map((entry) => {
    const calculation = calculateDailyEarnings(entry);

    switch (calculation.workType) {
      case 'normal':
        normalHours += calculation.hoursWorked;
        normalEarnings += calculation.dailyEarnings;
        break;
      case 'rest_day':
        restDayHours += calculation.hoursWorked;
        restDayEarnings += calculation.dailyEarnings;
        break;
      case 'public_holiday':
        publicHolidayHours += calculation.hoursWorked;
        publicHolidayEarnings += calculation.dailyEarnings;
        break;
    }

    return calculation;
  });

  const totalHours = normalHours + restDayHours + publicHolidayHours;
  const totalEarnings = normalEarnings + restDayEarnings + publicHolidayEarnings;

  return {
    month,
    normalHours,
    restDayHours,
    publicHolidayHours,
    totalHours,
    normalEarnings,
    restDayEarnings,
    publicHolidayEarnings,
    totalEarnings,
    entries: dailyCalculations,
  };
}

/**
 * Calculate projected monthly earnings based on current pace
 */
export function calculateProjectedMonthly(entries: WorkEntry[], month: string): number {
  const summary = calculateMonthlySummary(entries, month);
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;

  // Only calculate projection for current month
  if (month !== currentMonth) {
    return summary.totalEarnings;
  }

  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const dayOfMonth = today.getDate();

  if (dayOfMonth === 0 || summary.totalEarnings === 0) {
    return 0;
  }

  // Project earnings based on current pace
  const projectedEarnings = (summary.totalEarnings / dayOfMonth) * daysInMonth;
  return Math.round(projectedEarnings * 100) / 100; // Round to 2 decimal places
}

/**
 * Format earnings as currency (Malaysian Ringgit)
 */
export function formatCurrency(amount: number): string {
  return `RM ${amount.toFixed(2)}`;
}

/**
 * Format hours with decimal places
 */
export function formatHours(hours: number): string {
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  return `${wholeHours}h ${minutes}m`;
}

/**
 * Get work type display name
 */
export function getWorkTypeLabel(workType: WorkType): string {
  switch (workType) {
    case 'normal':
      return 'Normal Day';
    case 'rest_day':
      return 'Rest Day (2.0x OT)';
    case 'public_holiday':
      return 'Public Holiday (3.0x OT)';
    default:
      return 'Unknown';
  }
}
