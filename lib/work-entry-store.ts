import AsyncStorage from '@react-native-async-storage/async-storage';
import { WorkEntry } from './salary-calculator';

const WORK_ENTRIES_KEY = 'mygaji_work_entries';
const HOURLY_RATE_KEY = 'mygaji_hourly_rate';

/**
 * Get all work entries from local storage
 */
export async function getAllWorkEntries(): Promise<WorkEntry[]> {
  try {
    const data = await AsyncStorage.getItem(WORK_ENTRIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get work entries:', error);
    return [];
  }
}

/**
 * Get work entries for a specific date
 */
export async function getWorkEntriesForDate(date: string): Promise<WorkEntry[]> {
  try {
    const entries = await getAllWorkEntries();
    return entries.filter((entry) => entry.date === date);
  } catch (error) {
    console.error('Failed to get work entries for date:', error);
    return [];
  }
}

/**
 * Get work entries for a specific month
 */
export async function getWorkEntriesForMonth(month: string): Promise<WorkEntry[]> {
  try {
    const entries = await getAllWorkEntries();
    return entries.filter((entry) => entry.date.startsWith(month));
  } catch (error) {
    console.error('Failed to get work entries for month:', error);
    return [];
  }
}

/**
 * Add a new work entry
 */
export async function addWorkEntry(entry: WorkEntry): Promise<void> {
  try {
    const entries = await getAllWorkEntries();
    entries.push(entry);
    await AsyncStorage.setItem(WORK_ENTRIES_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error('Failed to add work entry:', error);
    throw error;
  }
}

/**
 * Update an existing work entry
 */
export async function updateWorkEntry(date: string, entry: WorkEntry): Promise<void> {
  try {
    const entries = await getAllWorkEntries();
    const index = entries.findIndex((e) => e.date === date);
    if (index !== -1) {
      entries[index] = entry;
      await AsyncStorage.setItem(WORK_ENTRIES_KEY, JSON.stringify(entries));
    }
  } catch (error) {
    console.error('Failed to update work entry:', error);
    throw error;
  }
}

/**
 * Delete a work entry
 */
export async function deleteWorkEntry(date: string): Promise<void> {
  try {
    const entries = await getAllWorkEntries();
    const filtered = entries.filter((e) => e.date !== date);
    await AsyncStorage.setItem(WORK_ENTRIES_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete work entry:', error);
    throw error;
  }
}

/**
 * Get the saved hourly rate
 */
export async function getHourlyRate(): Promise<number> {
  try {
    const rate = await AsyncStorage.getItem(HOURLY_RATE_KEY);
    return rate ? parseFloat(rate) : 0;
  } catch (error) {
    console.error('Failed to get hourly rate:', error);
    return 0;
  }
}

/**
 * Set the hourly rate (persists until explicitly changed)
 */
export async function setHourlyRate(rate: number): Promise<void> {
  try {
    await AsyncStorage.setItem(HOURLY_RATE_KEY, rate.toString());
  } catch (error) {
    console.error('Failed to set hourly rate:', error);
    throw error;
  }
}

/**
 * Clear all work entries (for testing/reset)
 */
export async function clearAllWorkEntries(): Promise<void> {
  try {
    await AsyncStorage.removeItem(WORK_ENTRIES_KEY);
  } catch (error) {
    console.error('Failed to clear work entries:', error);
    throw error;
  }
}

/**
 * Export all data as JSON (for backup)
 */
export async function exportAllData(): Promise<{
  entries: WorkEntry[];
  hourlyRate: number;
  exportDate: string;
}> {
  try {
    const entries = await getAllWorkEntries();
    const hourlyRate = await getHourlyRate();
    return {
      entries,
      hourlyRate,
      exportDate: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Failed to export data:', error);
    throw error;
  }
}

/**
 * Import data from JSON (for restore)
 */
export async function importData(data: {
  entries: WorkEntry[];
  hourlyRate: number;
}): Promise<void> {
  try {
    if (data.entries && Array.isArray(data.entries)) {
      await AsyncStorage.setItem(WORK_ENTRIES_KEY, JSON.stringify(data.entries));
    }
    if (data.hourlyRate) {
      await AsyncStorage.setItem(HOURLY_RATE_KEY, data.hourlyRate.toString());
    }
  } catch (error) {
    console.error('Failed to import data:', error);
    throw error;
  }
}
