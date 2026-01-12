import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CurrencyAlert {
  id: string;
  sourceCurrency: string;
  targetCurrency: string;
  targetRate: number;
  alertType: 'above' | 'below';
  isActive: boolean;
  createdAt: string;
  triggeredAt?: string;
}

export interface ExchangeRate {
  sourceCurrency: string;
  targetCurrency: string;
  rate: number;
  timestamp: string;
  trend: 'up' | 'down' | 'stable';
  weekHighRate: number;
  weekLowRate: number;
}

const ALERTS_KEY = 'mygaji_currency_alerts';
const RATES_KEY = 'mygaji_exchange_rates';

// Mock exchange rates (in production, use real API)
const MOCK_RATES: Record<string, number> = {
  'MYR-PKR': 62.5,
  'MYR-INR': 22.3,
  'MYR-BDT': 38.2,
  'MYR-THB': 12.5,
  'MYR-SGD': 0.35,
  'MYR-USD': 0.21,
};

/**
 * Create a new currency alert
 */
export async function createAlert(
  sourceCurrency: string,
  targetCurrency: string,
  targetRate: number,
  alertType: 'above' | 'below' = 'above'
): Promise<CurrencyAlert> {
  try {
    const alert: CurrencyAlert = {
      id: `alert_${Date.now()}`,
      sourceCurrency,
      targetCurrency,
      targetRate,
      alertType,
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    const alerts = await getAllAlerts();
    alerts.push(alert);
    await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));

    return alert;
  } catch (error) {
    console.error('Failed to create alert:', error);
    throw error;
  }
}

/**
 * Get all currency alerts
 */
export async function getAllAlerts(): Promise<CurrencyAlert[]> {
  try {
    const data = await AsyncStorage.getItem(ALERTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get alerts:', error);
    return [];
  }
}

/**
 * Get alert by ID
 */
export async function getAlertById(id: string): Promise<CurrencyAlert | null> {
  try {
    const alerts = await getAllAlerts();
    return alerts.find((alert) => alert.id === id) || null;
  } catch (error) {
    console.error('Failed to get alert:', error);
    return null;
  }
}

/**
 * Update alert
 */
export async function updateAlert(id: string, updates: Partial<CurrencyAlert>): Promise<void> {
  try {
    const alerts = await getAllAlerts();
    const index = alerts.findIndex((alert) => alert.id === id);

    if (index !== -1) {
      alerts[index] = { ...alerts[index], ...updates };
      await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(alerts));
    }
  } catch (error) {
    console.error('Failed to update alert:', error);
  }
}

/**
 * Delete alert
 */
export async function deleteAlert(id: string): Promise<void> {
  try {
    const alerts = await getAllAlerts();
    const filtered = alerts.filter((alert) => alert.id !== id);
    await AsyncStorage.setItem(ALERTS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete alert:', error);
  }
}

/**
 * Get current exchange rate (mock implementation)
 */
export async function getExchangeRate(
  sourceCurrency: string,
  targetCurrency: string
): Promise<ExchangeRate> {
  try {
    const key = `${sourceCurrency}-${targetCurrency}`;
    const rate = MOCK_RATES[key] || 1.0;

    // Mock trend calculation
    const trend = Math.random() > 0.5 ? 'up' : Math.random() > 0.5 ? 'down' : 'stable';

    // Mock week high/low
    const weekHighRate = rate * 1.05;
    const weekLowRate = rate * 0.95;

    return {
      sourceCurrency,
      targetCurrency,
      rate,
      timestamp: new Date().toISOString(),
      trend,
      weekHighRate,
      weekLowRate,
    };
  } catch (error) {
    console.error('Failed to get exchange rate:', error);
    throw error;
  }
}

/**
 * Check if alert should be triggered
 */
export async function checkAlertTrigger(alert: CurrencyAlert): Promise<boolean> {
  try {
    const rate = await getExchangeRate(alert.sourceCurrency, alert.targetCurrency);

    if (alert.alertType === 'above') {
      return rate.rate >= alert.targetRate;
    } else {
      return rate.rate <= alert.targetRate;
    }
  } catch (error) {
    console.error('Failed to check alert trigger:', error);
    return false;
  }
}

/**
 * Get AI recommendation for currency transfer
 */
export async function getTransferRecommendation(
  sourceCurrency: string,
  targetCurrency: string
): Promise<{
  recommendation: string;
  confidence: number;
  reasoning: string;
  bestTimeToTransfer: string;
}> {
  try {
    const rate = await getExchangeRate(sourceCurrency, targetCurrency);

    // Mock AI recommendation logic
    const isAtWeekHigh = rate.rate >= rate.weekHighRate * 0.98;
    const isAtWeekLow = rate.rate <= rate.weekLowRate * 1.02;

    let recommendation = 'WAIT';
    let confidence = 0.6;
    let reasoning = 'Rate is in normal range. Monitor for better rates.';
    let bestTimeToTransfer = 'Next week';

    if (isAtWeekHigh) {
      recommendation = 'SEND_NOW';
      confidence = 0.95;
      reasoning = `The rate is at its highest point this week (${rate.rate}). This is an excellent time to transfer.`;
      bestTimeToTransfer = 'Immediately';
    } else if (isAtWeekLow) {
      recommendation = 'WAIT';
      confidence = 0.85;
      reasoning = `The rate is at its lowest point this week (${rate.rate}). Wait for improvement.`;
      bestTimeToTransfer = 'In 3-5 days';
    } else if (rate.trend === 'up') {
      recommendation = 'SEND_SOON';
      confidence = 0.75;
      reasoning = `The rate is trending upward (${rate.trend}). Consider sending in the next 1-2 days.`;
      bestTimeToTransfer = 'Tomorrow or next day';
    }

    return {
      recommendation,
      confidence,
      reasoning,
      bestTimeToTransfer,
    };
  } catch (error) {
    console.error('Failed to get transfer recommendation:', error);
    throw error;
  }
}

/**
 * Get rate history
 */
export async function getRateHistory(
  sourceCurrency: string,
  targetCurrency: string,
  days: number = 30
): Promise<ExchangeRate[]> {
  try {
    const history: ExchangeRate[] = [];

    // Mock historical data
    for (let i = days; i > 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);

      const baseRate = MOCK_RATES[`${sourceCurrency}-${targetCurrency}`] || 1.0;
      const variance = (Math.random() - 0.5) * 0.1; // ±5% variance
      const rate = baseRate * (1 + variance);

      history.push({
        sourceCurrency,
        targetCurrency,
        rate: Math.round(rate * 100) / 100,
        timestamp: date.toISOString(),
        trend: Math.random() > 0.5 ? 'up' : 'down',
        weekHighRate: baseRate * 1.05,
        weekLowRate: baseRate * 0.95,
      });
    }

    return history;
  } catch (error) {
    console.error('Failed to get rate history:', error);
    return [];
  }
}

/**
 * Get all active alerts and check for triggers
 */
export async function checkAllAlerts(): Promise<CurrencyAlert[]> {
  try {
    const alerts = await getAllAlerts();
    const triggeredAlerts: CurrencyAlert[] = [];

    for (const alert of alerts) {
      if (alert.isActive) {
        const triggered = await checkAlertTrigger(alert);
        if (triggered) {
          alert.triggeredAt = new Date().toISOString();
          triggeredAlerts.push(alert);
        }
      }
    }

    return triggeredAlerts;
  } catch (error) {
    console.error('Failed to check all alerts:', error);
    return [];
  }
}

/**
 * Get supported currency pairs
 */
export function getSupportedCurrencyPairs(): string[] {
  return Object.keys(MOCK_RATES);
}

/**
 * Get supported currencies
 */
export function getSupportedCurrencies(): string[] {
  const currencies = new Set<string>();
  Object.keys(MOCK_RATES).forEach((pair) => {
    const [source, target] = pair.split('-');
    currencies.add(source);
    currencies.add(target);
  });
  return Array.from(currencies);
}
