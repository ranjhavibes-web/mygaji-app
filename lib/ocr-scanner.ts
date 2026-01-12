import AsyncStorage from '@react-native-async-storage/async-storage';

export interface OCRScanResult {
  id: string;
  timestamp: string;
  imageUri: string;
  extractedText: string;
  salary?: number;
  tax?: number;
  overtime?: number;
  workType?: 'normal' | 'rest_day' | 'public_holiday';
  hours?: number;
  confidence: number;
  corrections?: Record<string, string>;
}

const OCR_SCANS_KEY = 'mygaji_ocr_scans';

/**
 * Parse extracted text from pay slip image
 * This is a mock implementation - in production, use Google Vision API or similar
 */
function parsePaySlipText(text: string): Partial<OCRScanResult> {
  const result: Partial<OCRScanResult> = {
    confidence: 0.85,
  };

  // Extract salary patterns (RM, Ringgit, MYR)
  const salaryMatch = text.match(/(?:salary|gaji|RM|MYR)\s*:?\s*(\d+\.?\d*)/i);
  if (salaryMatch) {
    result.salary = parseFloat(salaryMatch[1]);
  }

  // Extract tax patterns
  const taxMatch = text.match(/(?:tax|cukai|deduction|potongan)\s*:?\s*(\d+\.?\d*)/i);
  if (taxMatch) {
    result.tax = parseFloat(taxMatch[1]);
  }

  // Extract overtime patterns
  const overtimeMatch = text.match(/(?:overtime|OT|lebih masa)\s*:?\s*(\d+\.?\d*)/i);
  if (overtimeMatch) {
    result.overtime = parseFloat(overtimeMatch[1]);
  }

  // Extract hours patterns
  const hoursMatch = text.match(/(?:hours|jam|hrs)\s*:?\s*(\d+\.?\d*)/i);
  if (hoursMatch) {
    result.hours = parseFloat(hoursMatch[1]);
  }

  // Detect work type
  if (text.match(/rest\s*day|hari\s*rehat|rest/i)) {
    result.workType = 'rest_day';
  } else if (text.match(/public\s*holiday|cuti\s*umum|holiday/i)) {
    result.workType = 'public_holiday';
  } else {
    result.workType = 'normal';
  }

  return result;
}

/**
 * Simulate OCR text extraction from image
 * In production, integrate with Google Vision API, Azure Computer Vision, or similar
 */
export async function extractTextFromImage(imageUri: string): Promise<string> {
  try {
    // Mock implementation - returns sample text
    // In production, send image to OCR API
    const mockText = `
      Pay Slip - Slip Gaji
      Employee: John Doe
      Date: 2024-01-15
      
      Salary: RM 3000
      Overtime: RM 500
      Tax: RM 300
      
      Hours: 160
      Rest Day: 8 hours
      Public Holiday: 0 hours
      
      Total Earnings: RM 3200
    `;

    return mockText;
  } catch (error) {
    console.error('Failed to extract text from image:', error);
    throw error;
  }
}

/**
 * Scan pay slip and extract data
 */
export async function scanPaySlip(imageUri: string): Promise<OCRScanResult> {
  try {
    // Extract text from image
    const extractedText = await extractTextFromImage(imageUri);

    // Parse extracted text
    const parsed = parsePaySlipText(extractedText);

    // Create scan result
    const scanResult: OCRScanResult = {
      id: `scan_${Date.now()}`,
      timestamp: new Date().toISOString(),
      imageUri,
      extractedText,
      confidence: parsed.confidence || 0.85,
      salary: parsed.salary,
      tax: parsed.tax,
      overtime: parsed.overtime,
      hours: parsed.hours,
      workType: parsed.workType,
      corrections: {},
    };

    // Save scan to history
    await saveScanToHistory(scanResult);

    return scanResult;
  } catch (error) {
    console.error('Failed to scan pay slip:', error);
    throw error;
  }
}

/**
 * Save scan to history
 */
export async function saveScanToHistory(scan: OCRScanResult): Promise<void> {
  try {
    const scans = await getAllScans();
    scans.push(scan);

    // Keep only last 50 scans
    if (scans.length > 50) {
      scans.splice(0, scans.length - 50);
    }

    await AsyncStorage.setItem(OCR_SCANS_KEY, JSON.stringify(scans));
  } catch (error) {
    console.error('Failed to save scan to history:', error);
  }
}

/**
 * Get all OCR scans
 */
export async function getAllScans(): Promise<OCRScanResult[]> {
  try {
    const data = await AsyncStorage.getItem(OCR_SCANS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get scans:', error);
    return [];
  }
}

/**
 * Get scan by ID
 */
export async function getScanById(id: string): Promise<OCRScanResult | null> {
  try {
    const scans = await getAllScans();
    return scans.find((scan) => scan.id === id) || null;
  } catch (error) {
    console.error('Failed to get scan:', error);
    return null;
  }
}

/**
 * Update scan with corrections
 */
export async function updateScanCorrections(
  id: string,
  corrections: Record<string, string>
): Promise<void> {
  try {
    const scans = await getAllScans();
    const scan = scans.find((s) => s.id === id);

    if (scan) {
      scan.corrections = corrections;

      // Update corrected values
      if (corrections.salary) {
        scan.salary = parseFloat(corrections.salary);
      }
      if (corrections.tax) {
        scan.tax = parseFloat(corrections.tax);
      }
      if (corrections.overtime) {
        scan.overtime = parseFloat(corrections.overtime);
      }
      if (corrections.hours) {
        scan.hours = parseFloat(corrections.hours);
      }

      await AsyncStorage.setItem(OCR_SCANS_KEY, JSON.stringify(scans));
    }
  } catch (error) {
    console.error('Failed to update scan corrections:', error);
  }
}

/**
 * Delete scan
 */
export async function deleteScan(id: string): Promise<void> {
  try {
    const scans = await getAllScans();
    const filtered = scans.filter((scan) => scan.id !== id);
    await AsyncStorage.setItem(OCR_SCANS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Failed to delete scan:', error);
  }
}

/**
 * Get scan statistics
 */
export async function getScanStatistics(): Promise<{
  totalScans: number;
  averageConfidence: number;
  lastScanDate: string | null;
}> {
  try {
    const scans = await getAllScans();

    if (scans.length === 0) {
      return {
        totalScans: 0,
        averageConfidence: 0,
        lastScanDate: null,
      };
    }

    const averageConfidence =
      scans.reduce((sum, scan) => sum + scan.confidence, 0) / scans.length;

    const lastScan = scans[scans.length - 1];

    return {
      totalScans: scans.length,
      averageConfidence,
      lastScanDate: lastScan.timestamp,
    };
  } catch (error) {
    console.error('Failed to get scan statistics:', error);
    return {
      totalScans: 0,
      averageConfidence: 0,
      lastScanDate: null,
    };
  }
}
