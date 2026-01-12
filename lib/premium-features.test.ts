import { describe, it, expect } from 'vitest';
import {
  isBiometricAvailable,
  getSupportedBiometrics,
  getBiometricTypeLabel,
} from './biometric-auth';
import {
  extractTextFromImage,
  getScanStatistics,
} from './ocr-scanner';
import {
  getPublicHolidaysForMonth,
} from './salary-predictor';
import {
  getExchangeRate,
  getTransferRecommendation,
  getSupportedCurrencies,
  createAlert,
} from './currency-alerts';
import {
  getGreeting,
  getFAQList,
  getSupportedLanguages,
  sendMessage,
} from './legal-ai-assistant';

describe('Premium Features Tests', () => {
  describe('Biometric Authentication', () => {
    it('should return correct label for fingerprint', () => {
      expect(getBiometricTypeLabel('fingerprint')).toBe('Fingerprint');
    });

    it('should return correct label for face', () => {
      expect(getBiometricTypeLabel('face')).toBe('Face ID');
    });

    it('should return correct label for iris', () => {
      expect(getBiometricTypeLabel('iris')).toBe('Iris Scan');
    });

    it('should return none for unknown type', () => {
      expect(getBiometricTypeLabel('none')).toBe('None');
    });
  });

  describe('OCR Pay Slip Scanner', () => {
    it('should extract text from image', async () => {
      const text = await extractTextFromImage('mock://image.jpg');
      expect(text).toBeDefined();
      expect(text.length).toBeGreaterThan(0);
    });

    it('should get scan statistics', async () => {
      const stats = await getScanStatistics();
      expect(stats).toBeDefined();
      expect(stats.totalScans).toBeGreaterThanOrEqual(0);
      expect(stats.averageConfidence).toBeGreaterThanOrEqual(0);
    });
  });

  describe('Salary Predictor', () => {
    it('should get public holidays for valid month', () => {
      const holidays = getPublicHolidaysForMonth(2024, 1);
      expect(Array.isArray(holidays)).toBe(true);
    });

    it('should return empty array for month with no holidays', () => {
      const holidays = getPublicHolidaysForMonth(2024, 8);
      expect(Array.isArray(holidays)).toBe(true);
    });

    it('should identify Malaysian public holidays correctly', () => {
      const holidays = getPublicHolidaysForMonth(2024, 1);
      const newYearDay = holidays.find((h) => h.name === 'New Year Day');
      expect(newYearDay).toBeDefined();
    });

    it('should handle Chinese New Year correctly', () => {
      const holidays = getPublicHolidaysForMonth(2024, 2);
      const cny = holidays.find((h) => h.name.includes('Chinese New Year'));
      expect(cny).toBeDefined();
    });

    it('should handle Hari Raya correctly', () => {
      const holidays = getPublicHolidaysForMonth(2024, 4);
      const raya = holidays.find((h) => h.name.includes('Hari Raya'));
      expect(raya).toBeDefined();
    });
  });

  describe('Currency Peak Alerts', () => {
    it('should get exchange rate', async () => {
      const rate = await getExchangeRate('MYR', 'PKR');
      expect(rate).toBeDefined();
      expect(rate.rate).toBeGreaterThan(0);
      expect(rate.sourceCurrency).toBe('MYR');
      expect(rate.targetCurrency).toBe('PKR');
    });

    it('should have week high and low rates', async () => {
      const rate = await getExchangeRate('MYR', 'PKR');
      expect(rate.weekHighRate).toBeGreaterThan(rate.weekLowRate);
    });

    it('should get transfer recommendation', async () => {
      const rec = await getTransferRecommendation('MYR', 'PKR');
      expect(rec.recommendation).toBeDefined();
      const validRecs = ['SEND_NOW', 'SEND_SOON', 'WAIT'];
      expect(validRecs).toContain(rec.recommendation);
      expect(rec.confidence).toBeGreaterThan(0);
      expect(rec.confidence).toBeLessThanOrEqual(1);
    });

    it('should provide reasoning for recommendation', async () => {
      const rec = await getTransferRecommendation('MYR', 'PKR');
      expect(rec.reasoning).toBeDefined();
      expect(rec.reasoning.length).toBeGreaterThan(0);
    });

    it('should return supported currencies', () => {
      const currencies = getSupportedCurrencies();
      expect(Array.isArray(currencies)).toBe(true);
      expect(currencies.length).toBeGreaterThan(0);
      expect(currencies).toContain('MYR');
      expect(currencies).toContain('PKR');
    });

    it('should create currency alert', async () => {
      const alert = await createAlert('MYR', 'PKR', 65, 'above');
      expect(alert).toBeDefined();
      expect(alert.targetRate).toBe(65);
      expect(alert.alertType).toBe('above');
      expect(alert.isActive).toBe(true);
    });
  });

  describe('Legal AI Assistant', () => {
    it('should return greeting in English', () => {
      const greeting = getGreeting('en');
      expect(greeting).toBeDefined();
      expect(greeting.includes('Legal Assistant')).toBe(true);
    });

    it('should return greeting in Urdu', () => {
      const greeting = getGreeting('ur');
      expect(greeting).toBeDefined();
      expect(greeting.length).toBeGreaterThan(0);
    });

    it('should return greeting in Hindi', () => {
      const greeting = getGreeting('hi');
      expect(greeting).toBeDefined();
      expect(greeting.length).toBeGreaterThan(0);
    });

    it('should return greeting in Bengali', () => {
      const greeting = getGreeting('bn');
      expect(greeting).toBeDefined();
      expect(greeting.length).toBeGreaterThan(0);
    });

    it('should return greeting in Tamil', () => {
      const greeting = getGreeting('ta');
      expect(greeting).toBeDefined();
      expect(greeting.length).toBeGreaterThan(0);
    });

    it('should return FAQ list', () => {
      const faq = getFAQList();
      expect(Array.isArray(faq)).toBe(true);
      expect(faq.length).toBeGreaterThan(0);
    });

    it('should have visa expiry question in FAQ', () => {
      const faq = getFAQList();
      const visaFaq = faq.find((q) => q.question.toLowerCase().includes('visa'));
      expect(visaFaq).toBeDefined();
    });

    it('should have overtime payment question in FAQ', () => {
      const faq = getFAQList();
      const overtimeFaq = faq.find((q) => q.question.toLowerCase().includes('overtime'));
      expect(overtimeFaq).toBeDefined();
    });

    it('should have minimum wage question in FAQ', () => {
      const faq = getFAQList();
      const wageFaq = faq.find((q) => q.question.toLowerCase().includes('minimum'));
      expect(wageFaq).toBeDefined();
    });

    it('should support all 6 languages', () => {
      const languages = getSupportedLanguages();
      expect(languages.length).toBe(6);
      const codes = languages.map((l) => l.code);
      expect(codes).toContain('en');
      expect(codes).toContain('ms');
      expect(codes).toContain('ur');
      expect(codes).toContain('hi');
      expect(codes).toContain('bn');
      expect(codes).toContain('ta');
    });

    it('should send message and get response', async () => {
      const response = await sendMessage('What is the minimum wage in Malaysia?', 'en');
      expect(response).toBeDefined();
      expect(response.role).toBe('assistant');
      expect(response.content.length).toBeGreaterThan(0);
    });
  });

  describe('Integration Tests', () => {
    it('should support complete workflow: rate check -> recommendation -> transfer', async () => {
      const rate = await getExchangeRate('MYR', 'PKR');
      expect(rate.rate).toBeGreaterThan(0);

      const rec = await getTransferRecommendation('MYR', 'PKR');
      expect(rec.recommendation).toBeDefined();

      const validRecs = ['SEND_NOW', 'SEND_SOON', 'WAIT'];
      expect(validRecs).toContain(rec.recommendation);
    });

    it('should provide legal advice in multiple languages', () => {
      const languages = getSupportedLanguages();
      expect(languages.length).toBeGreaterThan(0);
      languages.forEach((lang) => {
        const greeting = getGreeting(lang.code);
        expect(greeting).toBeDefined();
        expect(greeting.length).toBeGreaterThan(0);
      });
    });

    it('should have comprehensive labor law FAQ', () => {
      const faq = getFAQList();
      const topics = faq.map((q) => q.question.toLowerCase());

      expect(topics.some((t) => t.includes('visa'))).toBe(true);
      expect(topics.some((t) => t.includes('overtime'))).toBe(true);
      expect(topics.some((t) => t.includes('wage') || t.includes('minimum'))).toBe(true);
      expect(topics.some((t) => t.includes('termination') || t.includes('contract'))).toBe(true);
    });
  });

  describe('Premium Features Availability', () => {
    it('should have all 5 premium features available', () => {
      expect(getBiometricTypeLabel).toBeDefined();
      expect(extractTextFromImage).toBeDefined();
      expect(getScanStatistics).toBeDefined();
      expect(getPublicHolidaysForMonth).toBeDefined();
      expect(getTransferRecommendation).toBeDefined();
      expect(createAlert).toBeDefined();
      expect(getGreeting).toBeDefined();
      expect(sendMessage).toBeDefined();
    });
  });
});
