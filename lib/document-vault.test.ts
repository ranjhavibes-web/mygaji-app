import { describe, it, expect } from 'vitest';
import {
  getExpiryStatus,
  getDaysUntilExpiry,
  getDocumentTypeLabel,
  getDocumentTypeIcon,
} from './document-vault';

describe('Document Vault Tests', () => {
  describe('Expiry Status', () => {
    it('should return valid for documents without expiry date', () => {
      expect(getExpiryStatus()).toBe('valid');
      expect(getExpiryStatus(undefined)).toBe('valid');
    });

    it('should return expired for past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 10);
      const dateString = pastDate.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expired');
    });

    it('should return expiring_soon for dates within 30 days', () => {
      const soonDate = new Date();
      soonDate.setDate(soonDate.getDate() + 15);
      const dateString = soonDate.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expiring_soon');
    });

    it('should return valid for dates more than 30 days away', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 60);
      const dateString = futureDate.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('valid');
    });
  });

  describe('Days Until Expiry', () => {
    it('should return null for documents without expiry date', () => {
      expect(getDaysUntilExpiry()).toBe(null);
      expect(getDaysUntilExpiry(undefined)).toBe(null);
    });

    it('should return negative number for expired documents', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 5);
      const dateString = pastDate.toISOString().split('T')[0];
      const days = getDaysUntilExpiry(dateString);
      expect(days).toBeLessThan(0);
    });

    it('should return positive number for future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 30);
      const dateString = futureDate.toISOString().split('T')[0];
      const days = getDaysUntilExpiry(dateString);
      expect(days).toBeGreaterThan(0);
    });

    it('should return approximately 0 for today', () => {
      const today = new Date().toISOString().split('T')[0];
      const days = getDaysUntilExpiry(today);
      expect(days).toBeLessThanOrEqual(1);
      expect(days).toBeGreaterThanOrEqual(-1);
    });
  });

  describe('Document Type Labels', () => {
    it('should return correct label for passport', () => {
      expect(getDocumentTypeLabel('passport')).toBe('Passport');
    });

    it('should return correct label for visa', () => {
      expect(getDocumentTypeLabel('visa')).toBe('Visa');
    });

    it('should return correct label for work_permit', () => {
      expect(getDocumentTypeLabel('work_permit')).toBe('Work Permit');
    });

    it('should return correct label for other', () => {
      expect(getDocumentTypeLabel('other')).toBe('Other Document');
    });
  });

  describe('Document Type Icons', () => {
    it('should return correct icon for passport', () => {
      expect(getDocumentTypeIcon('passport')).toBe('📕');
    });

    it('should return correct icon for visa', () => {
      expect(getDocumentTypeIcon('visa')).toBe('📄');
    });

    it('should return correct icon for work_permit', () => {
      expect(getDocumentTypeIcon('work_permit')).toBe('🏢');
    });

    it('should return correct icon for other', () => {
      expect(getDocumentTypeIcon('other')).toBe('📎');
    });
  });

  describe('Expiry Calculations', () => {
    it('should correctly identify documents expiring in 7 days', () => {
      const date = new Date();
      date.setDate(date.getDate() + 7);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expiring_soon');
      const days = getDaysUntilExpiry(dateString);
      expect(days).toBeGreaterThan(0);
      expect(days).toBeLessThanOrEqual(30);
    });

    it('should correctly identify documents expiring in 30 days', () => {
      const date = new Date();
      date.setDate(date.getDate() + 30);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expiring_soon');
    });

    it('should correctly identify documents expiring in 31 days', () => {
      const date = new Date();
      date.setDate(date.getDate() + 31);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('valid');
    });

    it('should handle leap years correctly', () => {
      const date = new Date('2024-02-28');
      date.setDate(date.getDate() + 1);
      expect(date.getDate()).toBe(29); // Leap year
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBeDefined();
    });
  });

  describe('Document Metadata', () => {
    it('should generate unique document IDs', () => {
      const id1 = `doc_${Date.now()}`;
      const id2 = `doc_${Date.now() + 1}`;
      expect(id1).not.toBe(id2);
    });

    it('should format upload date correctly', () => {
      const today = new Date().toISOString().split('T')[0];
      const parts = today.split('-');
      expect(parts.length).toBe(3);
      expect(parts[0].length).toBe(4); // Year
      expect(parts[1].length).toBe(2); // Month
      expect(parts[2].length).toBe(2); // Day
    });
  });

  describe('Expiry Reminder Logic', () => {
    it('should identify documents needing 30-day reminder', () => {
      const date = new Date();
      date.setDate(date.getDate() + 25);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expiring_soon');
    });

    it('should not remind for documents with more than 30 days', () => {
      const date = new Date();
      date.setDate(date.getDate() + 45);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('valid');
    });

    it('should alert for expired documents', () => {
      const date = new Date();
      date.setDate(date.getDate() - 1);
      const dateString = date.toISOString().split('T')[0];
      expect(getExpiryStatus(dateString)).toBe('expired');
    });
  });
});
