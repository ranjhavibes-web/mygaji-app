import AsyncStorage from '@react-native-async-storage/async-storage';

export type Currency = 'PKR' | 'INR' | 'BDT' | 'THB' | 'SGD' | 'USD' | 'MYR';

interface CurrencyRate {
  code: Currency;
  name: string;
  symbol: string;
  rate: number; // Rate relative to MYR (Malaysian Ringgit)
}

// Currency rates relative to MYR (1 MYR = X currency)
// These are approximate rates and should be updated regularly
const CURRENCY_RATES: Record<Currency, CurrencyRate> = {
  MYR: { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', rate: 1 },
  PKR: { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs', rate: 29.5 },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 20.2 },
  BDT: { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', rate: 25.8 },
  THB: { code: 'THB', name: 'Thai Baht', symbol: '฿', rate: 12.8 },
  SGD: { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rate: 0.35 },
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rate: 0.22 },
};

const SELECTED_CURRENCY_KEY = 'mygaji_selected_currency';
const LAST_RATE_UPDATE_KEY = 'mygaji_last_rate_update';

/**
 * Get the user's selected home currency
 */
export async function getSelectedCurrency(): Promise<Currency> {
  try {
    const currency = await AsyncStorage.getItem(SELECTED_CURRENCY_KEY);
    return (currency as Currency) || 'PKR'; // Default to PKR for Pakistani workers
  } catch (error) {
    console.error('Failed to get selected currency:', error);
    return 'PKR';
  }
}

/**
 * Set the user's home currency
 */
export async function setSelectedCurrency(currency: Currency): Promise<void> {
  try {
    await AsyncStorage.setItem(SELECTED_CURRENCY_KEY, currency);
  } catch (error) {
    console.error('Failed to set selected currency:', error);
  }
}

/**
 * Get all available currencies
 */
export function getAvailableCurrencies(): CurrencyRate[] {
  return Object.values(CURRENCY_RATES);
}

/**
 * Convert MYR to another currency
 */
export function convertCurrency(amountInMYR: number, targetCurrency: Currency): number {
  const rate = CURRENCY_RATES[targetCurrency]?.rate || 1;
  return amountInMYR * rate;
}

/**
 * Get currency info
 */
export function getCurrencyInfo(currency: Currency): CurrencyRate {
  return CURRENCY_RATES[currency] || CURRENCY_RATES.MYR;
}

/**
 * Format amount in a specific currency
 */
export function formatCurrency(amount: number, currency: Currency): string {
  const info = getCurrencyInfo(currency);
  const converted = convertCurrency(amount, currency);

  // Format based on currency
  if (currency === 'INR' || currency === 'BDT') {
    return `${info.symbol}${converted.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  return `${info.symbol}${converted.toFixed(2)}`;
}

/**
 * Get exchange rate between two currencies
 */
export function getExchangeRate(fromCurrency: Currency, toCurrency: Currency): number {
  const fromRate = CURRENCY_RATES[fromCurrency]?.rate || 1;
  const toRate = CURRENCY_RATES[toCurrency]?.rate || 1;
  return toRate / fromRate;
}

/**
 * Update currency rates (mock implementation)
 * In production, this would fetch from an API
 */
export async function updateCurrencyRates(): Promise<void> {
  try {
    // In a real app, you would fetch rates from an API like:
    // const response = await fetch('https://api.exchangerate-api.com/v4/latest/MYR');
    // const data = await response.json();
    // Update CURRENCY_RATES with new data

    // For now, just update the timestamp
    await AsyncStorage.setItem(LAST_RATE_UPDATE_KEY, new Date().toISOString());
  } catch (error) {
    console.error('Failed to update currency rates:', error);
  }
}

/**
 * Get the last time rates were updated
 */
export async function getLastRateUpdate(): Promise<Date | null> {
  try {
    const timestamp = await AsyncStorage.getItem(LAST_RATE_UPDATE_KEY);
    return timestamp ? new Date(timestamp) : null;
  } catch (error) {
    console.error('Failed to get last rate update:', error);
    return null;
  }
}
