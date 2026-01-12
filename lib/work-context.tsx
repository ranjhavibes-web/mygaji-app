import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { WorkEntry, calculateMonthlySummary, calculateProjectedMonthly, MonthlySummary } from './salary-calculator';
import {
  getAllWorkEntries,
  getHourlyRate,
  setHourlyRate as saveHourlyRate,
  addWorkEntry as storeWorkEntry,
  deleteWorkEntry as removeWorkEntry,
  getWorkEntriesForMonth,
} from './work-entry-store';

interface WorkContextType {
  // Data
  workEntries: WorkEntry[];
  hourlyRate: number;
  currentMonthlySummary: MonthlySummary | null;
  projectedMonthly: number;

  // Actions
  setHourlyRate: (rate: number) => Promise<void>;
  addWorkEntry: (entry: WorkEntry) => Promise<void>;
  deleteWorkEntry: (date: string) => Promise<void>;
  loadWorkEntries: () => Promise<void>;
  getCurrentMonthSummary: () => Promise<MonthlySummary | null>;

  // Utilities
  isLoading: boolean;
  error: string | null;
}

const WorkContext = createContext<WorkContextType | undefined>(undefined);

export function WorkProvider({ children }: { children: React.ReactNode }) {
  const [workEntries, setWorkEntries] = useState<WorkEntry[]>([]);
  const [hourlyRate, setHourlyRateState] = useState<number>(0);
  const [currentMonthlySummary, setCurrentMonthlySummary] = useState<MonthlySummary | null>(null);
  const [projectedMonthly, setProjectedMonthly] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get current month in YYYY-MM format
  const getCurrentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  };

  // Load all data on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const entries = await getAllWorkEntries();
        const rate = await getHourlyRate();

        setWorkEntries(entries);
        setHourlyRateState(rate);

        // Calculate current month summary
        const month = getCurrentMonth();
        const monthEntries = entries.filter((e) => e.date.startsWith(month));
        if (monthEntries.length > 0) {
          const summary = calculateMonthlySummary(entries, month);
          setCurrentMonthlySummary(summary);
          const projected = calculateProjectedMonthly(entries, month);
          setProjectedMonthly(projected);
        }

        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const setHourlyRate = useCallback(
    async (rate: number) => {
      try {
        await saveHourlyRate(rate);
        setHourlyRateState(rate);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to save hourly rate');
        throw err;
      }
    },
    [],
  );

  const addWorkEntry = useCallback(
    async (entry: WorkEntry) => {
      try {
        await storeWorkEntry(entry);
        const updatedEntries = await getAllWorkEntries();
        setWorkEntries(updatedEntries);

        // Update monthly summary
        const month = getCurrentMonth();
        const summary = calculateMonthlySummary(updatedEntries, month);
        setCurrentMonthlySummary(summary);
        const projected = calculateProjectedMonthly(updatedEntries, month);
        setProjectedMonthly(projected);

        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add work entry');
        throw err;
      }
    },
    [],
  );

  const deleteWorkEntry = useCallback(
    async (date: string) => {
      try {
        await removeWorkEntry(date);
        const updatedEntries = await getAllWorkEntries();
        setWorkEntries(updatedEntries);

        // Update monthly summary
        const month = getCurrentMonth();
        const summary = calculateMonthlySummary(updatedEntries, month);
        setCurrentMonthlySummary(summary);
        const projected = calculateProjectedMonthly(updatedEntries, month);
        setProjectedMonthly(projected);

        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete work entry');
        throw err;
      }
    },
    [],
  );

  const loadWorkEntries = useCallback(async () => {
    try {
      const entries = await getAllWorkEntries();
      setWorkEntries(entries);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load work entries');
    }
  }, []);

  const getCurrentMonthSummary = useCallback(async () => {
    try {
      const month = getCurrentMonth();
      const entries = await getWorkEntriesForMonth(month);
      if (entries.length === 0) {
        return null;
      }
      const allEntries = await getAllWorkEntries();
      return calculateMonthlySummary(allEntries, month);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to get monthly summary');
      return null;
    }
  }, []);

  return (
    <WorkContext.Provider
      value={{
        workEntries,
        hourlyRate,
        currentMonthlySummary,
        projectedMonthly,
        setHourlyRate,
        addWorkEntry,
        deleteWorkEntry,
        loadWorkEntries,
        getCurrentMonthSummary,
        isLoading,
        error,
      }}
    >
      {children}
    </WorkContext.Provider>
  );
}

export function useWork() {
  const context = useContext(WorkContext);
  if (!context) {
    throw new Error('useWork must be used within WorkProvider');
  }
  return context;
}
