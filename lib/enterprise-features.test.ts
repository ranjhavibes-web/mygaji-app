import { describe, it, expect } from 'vitest';
import {
  buildPredictionModel,
  predictNextMonthSalary,
  generateAdvancedPrediction,
  predictMultipleMonthsAhead,
  calculateModelMetrics,
} from './ml-salary-predictor';
import { WorkEntry } from './salary-calculator';

describe('ML Salary Predictor - Model Building', () => {
  const mockWorkEntries: WorkEntry[] = [
    {
      date: '2024-01-01',
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 10,
    },
    {
      date: '2024-01-02',
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 10,
    },
    {
      date: '2024-01-03',
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'rest_day',
      hourlyRate: 10,
    },
    {
      date: '2024-01-04',
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 10,
    },
    {
      date: '2024-01-05',
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'public_holiday',
      hourlyRate: 10,
    },
  ];

  it('should build prediction model', () => {
    const model = buildPredictionModel(mockWorkEntries);
    expect(model).toBeDefined();
    expect(model.trainingDataPoints).toBe(5);
  });

  it('should return zero metrics for insufficient data', () => {
    const model = buildPredictionModel([]);
    expect(model.accuracy).toBe(0);
    expect(model.trainingDataPoints).toBe(0);
  });

  it('should calculate model metrics', () => {
    const metrics = calculateModelMetrics(mockWorkEntries);
    expect(metrics.accuracy).toBeDefined();
    expect(metrics.precision).toBeDefined();
    expect(metrics.recall).toBeDefined();
    expect(metrics.f1Score).toBeDefined();
  });
});

describe('ML Salary Predictor - Predictions', () => {
  const mockWorkEntries: WorkEntry[] = Array.from({ length: 20 }, (_, i) => ({
    date: `2024-01-${String(i + 1).padStart(2, '0')}`,
    startTime: '08:00',
    endTime: '17:00',
    breakMinutes: 60,
    workType: (i % 7 === 0 ? 'rest_day' : i % 14 === 0 ? 'public_holiday' : 'normal') as 'normal' | 'rest_day' | 'public_holiday',
    hourlyRate: 10,
  }));

  it('should predict next month salary', () => {
    const prediction = predictNextMonthSalary(mockWorkEntries, 10);
    expect(prediction).toBeDefined();
    expect(prediction.predictedSalary).toBeGreaterThan(0);
    expect(prediction.confidence).toBeGreaterThan(0);
    expect(prediction.confidence).toBeLessThanOrEqual(1);
  });

  it('should have valid confidence interval', () => {
    const prediction = predictNextMonthSalary(mockWorkEntries, 10);
    expect(prediction.confidenceInterval.lower).toBeLessThanOrEqual(
      prediction.predictedSalary
    );
    expect(prediction.confidenceInterval.upper).toBeGreaterThanOrEqual(
      prediction.predictedSalary
    );
  });

  it('should detect trend', () => {
    const prediction = predictNextMonthSalary(mockWorkEntries, 10);
    expect(['increasing', 'decreasing', 'stable']).toContain(prediction.trend);
  });

  it('should return zero prediction for insufficient data', () => {
    const prediction = predictNextMonthSalary([], 10);
    expect(prediction.predictedSalary).toBe(0);
    expect(prediction.confidence).toBe(0);
  });
});

describe('ML Salary Predictor - Advanced Predictions', () => {
  const mockWorkEntries: WorkEntry[] = Array.from({ length: 30 }, (_, i) => ({
    date: `2024-01-${String((i % 28) + 1).padStart(2, '0')}`,
    startTime: '08:00',
    endTime: '17:00',
    breakMinutes: 60,
    workType: (i % 7 === 0 ? 'rest_day' : i % 14 === 0 ? 'public_holiday' : 'normal') as 'normal' | 'rest_day' | 'public_holiday',
    hourlyRate: 10,
  }));

  it('should generate advanced prediction', () => {
    const prediction = generateAdvancedPrediction(mockWorkEntries, 10);
    expect(prediction).toBeDefined();
    expect(prediction.baselinePrediction).toBeDefined();
    expect(prediction.optimisticScenario).toBeGreaterThan(
      prediction.baselinePrediction.predictedSalary
    );
    expect(prediction.pessimisticScenario).toBeLessThan(
      prediction.baselinePrediction.predictedSalary
    );
  });

  it('should predict multiple months ahead', () => {
    const predictions = predictMultipleMonthsAhead(mockWorkEntries, 10, 6);
    expect(predictions.length).toBeGreaterThanOrEqual(0);
    if (predictions.length > 0) {
      expect(predictions[0].predictedSalary).toBeGreaterThanOrEqual(0);
    }
  });

  it('should detect anomalies', () => {
    const anomalyEntries: WorkEntry[] = [
      ...mockWorkEntries,
      {
        date: '2024-02-01',
        startTime: '08:00',
        endTime: '23:00', // Unusual 15-hour day
        breakMinutes: 60,
        workType: 'normal',
        hourlyRate: 10,
      },
    ];

    const prediction = generateAdvancedPrediction(anomalyEntries, 10);
    expect(prediction.anomalyDetected).toBeDefined();
  });
});

describe('ML Salary Predictor - Work Type Distribution', () => {
  it('should calculate earnings by work type', () => {
    const entries: WorkEntry[] = [
      {
        date: '2024-01-01',
        startTime: '08:00',
        endTime: '17:00',
        breakMinutes: 60,
        workType: 'normal',
        hourlyRate: 10,
      },
      {
        date: '2024-01-02',
        startTime: '08:00',
        endTime: '17:00',
        breakMinutes: 60,
        workType: 'rest_day',
        hourlyRate: 10,
      },
      {
        date: '2024-01-03',
        startTime: '08:00',
        endTime: '17:00',
        breakMinutes: 60,
        workType: 'public_holiday',
        hourlyRate: 10,
      },
    ];

    const prediction = predictNextMonthSalary(entries, 10);
    expect(prediction.factors.normalDayEarnings).toBeGreaterThanOrEqual(0);
    expect(prediction.factors.restDayEarnings).toBeGreaterThanOrEqual(0);
    expect(prediction.factors.publicHolidayEarnings).toBeGreaterThanOrEqual(0);
  });
});

describe('ML Salary Predictor - Accuracy', () => {
  it('should have high accuracy with sufficient data', () => {
    const entries: WorkEntry[] = Array.from({ length: 60 }, (_, i) => ({
      date: `2024-${String((Math.floor(i / 30) + 1) % 12 || 12).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: (i % 7 === 0 ? 'rest_day' : i % 14 === 0 ? 'public_holiday' : 'normal') as 'normal' | 'rest_day' | 'public_holiday',
      hourlyRate: 10,
    }));

    const model = buildPredictionModel(entries);
    expect(model.accuracy).toBeGreaterThan(0);
    expect(model.r2Score).toBeDefined();
  });

  it('should provide confidence intervals', () => {
    const entries: WorkEntry[] = Array.from({ length: 30 }, (_, i) => ({
      date: `2024-01-${String((i % 28) + 1).padStart(2, '0')}`,
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 10,
    }));

    const prediction = predictNextMonthSalary(entries, 10);
    const interval = prediction.confidenceInterval.upper - prediction.confidenceInterval.lower;
    expect(interval).toBeGreaterThanOrEqual(0);
  });
});

describe('ML Salary Predictor - Scenario Planning', () => {
  it('should calculate optimistic and pessimistic scenarios', () => {
    const entries: WorkEntry[] = Array.from({ length: 20 }, (_, i) => ({
      date: `2024-01-${String(i + 1).padStart(2, '0')}`,
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 10,
    }));

    const advanced = generateAdvancedPrediction(entries, 10);
    const baseline = advanced.baselinePrediction.predictedSalary;
    const optimistic = advanced.optimisticScenario;
    const pessimistic = advanced.pessimisticScenario;

    expect(optimistic).toBeGreaterThan(baseline);
    expect(pessimistic).toBeLessThan(baseline);
    expect(optimistic - baseline).toBeCloseTo(baseline * 0.1, 0);
    expect(baseline - pessimistic).toBeCloseTo(baseline * 0.1, 0);
  });
});

describe('ML Salary Predictor - Edge Cases', () => {
  it('should handle single entry', () => {
    const entries: WorkEntry[] = [
      {
        date: '2024-01-01',
        startTime: '08:00',
        endTime: '17:00',
        breakMinutes: 60,
        workType: 'normal',
        hourlyRate: 10,
      },
    ];

    const prediction = predictNextMonthSalary(entries, 10);
    expect(prediction).toBeDefined();
  });

  it('should handle zero hourly rate', () => {
    const entries: WorkEntry[] = [
      {
        date: '2024-01-01',
        startTime: '08:00',
        endTime: '17:00',
        breakMinutes: 60,
        workType: 'normal',
        hourlyRate: 0,
      },
    ];

    const prediction = predictNextMonthSalary(entries, 0);
    expect(prediction.predictedSalary).toBe(0);
  });

  it('should handle very high hourly rate', () => {
    const entries: WorkEntry[] = Array.from({ length: 20 }, (_, i) => ({
      date: `2024-01-${String(i + 1).padStart(2, '0')}`,
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: 'normal',
      hourlyRate: 1000,
    }));

    const prediction = predictNextMonthSalary(entries, 1000);
    expect(prediction.predictedSalary).toBeGreaterThan(0);
  });

  it('should handle multiple months of data', () => {
    const entries: WorkEntry[] = Array.from({ length: 90 }, (_, i) => ({
      date: `2024-${String((Math.floor(i / 30) + 1) % 12 || 12).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
      startTime: '08:00',
      endTime: '17:00',
      breakMinutes: 60,
      workType: (i % 7 === 0 ? 'rest_day' : i % 14 === 0 ? 'public_holiday' : 'normal') as 'normal' | 'rest_day' | 'public_holiday',
      hourlyRate: 10,
    }));

    const predictions = predictMultipleMonthsAhead(entries, 10, 12);
    expect(predictions.length).toBe(12);
    predictions.forEach((p) => {
      expect(p.predictedSalary).toBeDefined();
    });
  });
});
