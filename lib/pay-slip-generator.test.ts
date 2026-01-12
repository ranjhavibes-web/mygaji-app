import { describe, it, expect } from 'vitest';
import { generatePaySlipHTML, generatePaySlipJSON, generatePaySlipCSV, PaySlipData } from './pay-slip-generator';
import { MonthlySummary } from './salary-calculator';

describe('Pay Slip Generator', () => {
  const mockSummary: MonthlySummary = {
    month: '2024-01',
    normalHours: 160,
    restDayHours: 16,
    publicHolidayHours: 8,
    totalHours: 184,
    normalEarnings: 2400,
    restDayEarnings: 480,
    publicHolidayEarnings: 360,
    totalEarnings: 3240,
    entries: [],
  };

  const mockPaySlipData: PaySlipData = {
    employeeName: 'John Doe',
    employeeID: 'EMP001',
    month: '2024-01',
    summary: mockSummary,
    hourlyRate: 15,
    companyName: 'Test Company',
    companyAddress: '123 Main Street, Kuala Lumpur',
  };

  describe('generatePaySlipHTML', () => {
    it('should generate valid HTML', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('<!DOCTYPE html>');
      expect(html).toContain('</html>');
      expect(html).toContain('PAY SLIP');
    });

    it('should include employee information', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('John Doe');
      expect(html).toContain('EMP001');
    });

    it('should include company information', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('Test Company');
      expect(html).toContain('123 Main Street, Kuala Lumpur');
    });

    it('should include salary breakdown', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('Normal Day');
      expect(html).toContain('Rest Day');
      expect(html).toContain('Public Holiday');
      expect(html).toContain('2400');
      expect(html).toContain('480');
      expect(html).toContain('360');
    });

    it('should include total earnings', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('3240');
    });

    it('should include legal basis', () => {
      const html = generatePaySlipHTML(mockPaySlipData);
      expect(html).toContain('Malaysian Employment Act 1955');
    });

    it('should handle missing optional fields', () => {
      const minimalData: PaySlipData = {
        employeeName: 'Jane Doe',
        month: '2024-01',
        summary: mockSummary,
        hourlyRate: 15,
      };
      const html = generatePaySlipHTML(minimalData);
      expect(html).toContain('Jane Doe');
      expect(html).toContain('PAY SLIP');
    });
  });

  describe('generatePaySlipJSON', () => {
    it('should generate valid JSON', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed).toBeDefined();
      expect(parsed.type).toBe('MyGaji Pay Slip');
    });

    it('should include all required fields', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed.month).toBe('2024-01');
      expect(parsed.employee.name).toBe('John Doe');
      expect(parsed.employee.id).toBe('EMP001');
      expect(parsed.hourlyRate).toBe(15);
    });

    it('should include breakdown details', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed.breakdown.normalDay.hours).toBe(160);
      expect(parsed.breakdown.normalDay.multiplier).toBe(1.0);
      expect(parsed.breakdown.normalDay.earnings).toBe(2400);
      expect(parsed.breakdown.restDay.hours).toBe(16);
      expect(parsed.breakdown.restDay.multiplier).toBe(2.0);
      expect(parsed.breakdown.restDay.earnings).toBe(480);
      expect(parsed.breakdown.publicHoliday.hours).toBe(8);
      expect(parsed.breakdown.publicHoliday.multiplier).toBe(3.0);
      expect(parsed.breakdown.publicHoliday.earnings).toBe(360);
    });

    it('should include summary totals', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed.summary.totalHours).toBe(184);
      expect(parsed.summary.totalEarnings).toBe(3240);
    });

    it('should include legal basis', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed.legalBasis).toBe('Malaysian Employment Act 1955');
    });

    it('should include generated timestamp', () => {
      const json = generatePaySlipJSON(mockPaySlipData);
      const parsed = JSON.parse(json);
      expect(parsed.generatedAt).toBeDefined();
      expect(new Date(parsed.generatedAt)).toBeInstanceOf(Date);
    });
  });

  describe('generatePaySlipCSV', () => {
    it('should generate valid CSV', () => {
      const csv = generatePaySlipCSV(mockPaySlipData);
      expect(csv).toContain('MyGaji - Pay Slip');
      expect(csv).toContain('Month,2024-01');
      expect(csv).toContain('Employee Name,John Doe');
    });

    it('should include all salary data', () => {
      const csv = generatePaySlipCSV(mockPaySlipData);
      expect(csv).toContain('Normal Day,160.00,1.0x,2400.00');
      expect(csv).toContain('Rest Day,16.00,2.0x,480.00');
      expect(csv).toContain('Public Holiday,8.00,3.0x,360.00');
    });

    it('should include totals', () => {
      const csv = generatePaySlipCSV(mockPaySlipData);
      expect(csv).toContain('Total Hours,184.00');
      expect(csv).toContain('Total Earnings,3240.00');
    });

    it('should include legal basis', () => {
      const csv = generatePaySlipCSV(mockPaySlipData);
      expect(csv).toContain('Malaysian Employment Act 1955');
    });

    it('should be properly formatted with line breaks', () => {
      const csv = generatePaySlipCSV(mockPaySlipData);
      const lines = csv.split('\n');
      expect(lines.length).toBeGreaterThan(10);
    });
  });
});
