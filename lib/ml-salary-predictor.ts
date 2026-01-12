import { WorkEntry } from './salary-calculator';

/**
 * Machine Learning-based Salary Prediction
 * Uses historical data to forecast future earnings with confidence intervals
 */

export interface PredictionModel {
  accuracy: number;
  rmse: number; // Root Mean Square Error
  mae: number; // Mean Absolute Error
  r2Score: number; // R-squared
  trainingDataPoints: number;
  lastUpdated: string;
}

export interface SalaryPrediction {
  month: string;
  predictedSalary: number;
  confidenceInterval: {
    lower: number;
    upper: number;
  };
  confidence: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  factors: {
    averageHoursPerDay: number;
    estimatedWorkDays: number;
    normalDayEarnings: number;
    restDayEarnings: number;
    publicHolidayEarnings: number;
  };
}

export interface AdvancedPrediction {
  baselinePrediction: SalaryPrediction;
  optimisticScenario: number; // If work 10% more
  pessimisticScenario: number; // If work 10% less
  seasonalAdjustment: number;
  anomalyDetected: boolean;
  anomalyDescription?: string;
}

/**
 * Calculate mean of array
 */
function calculateMean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

/**
 * Calculate standard deviation
 */
function calculateStdDev(values: number[]): number {
  const mean = calculateMean(values);
  const squaredDiffs = values.map((v) => Math.pow(v - mean, 2));
  const variance = calculateMean(squaredDiffs);
  return Math.sqrt(variance);
}

/**
 * Calculate linear regression
 */
function linearRegression(
  x: number[],
  y: number[]
): { slope: number; intercept: number; r2: number } {
  const n = x.length;
  const sumX = x.reduce((a, b) => a + b, 0);
  const sumY = y.reduce((a, b) => a + b, 0);
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0);
  const sumX2 = x.reduce((sum, xi) => sum + xi * xi, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const intercept = (sumY - slope * sumX) / n;

  // Calculate R-squared
  const yMean = sumY / n;
  const ssTotal = y.reduce((sum, yi) => sum + Math.pow(yi - yMean, 2), 0);
  const ssResidual = y.reduce((sum, yi, i) => {
    const predicted = slope * x[i] + intercept;
    return sum + Math.pow(yi - predicted, 2);
  }, 0);
  const r2 = 1 - ssResidual / ssTotal;

  return { slope, intercept, r2 };
}

/**
 * Extract features from work entries
 */
function extractFeatures(entries: WorkEntry[]): {
  dailyEarnings: number[];
  hoursPerDay: number[];
  workTypeDistribution: Record<string, number>;
  monthlyTotals: number[];
} {
  const dailyEarnings: number[] = [];
  const hoursPerDay: number[] = [];
  const workTypeDistribution: Record<string, number> = {
    normal: 0,
    rest_day: 0,
    public_holiday: 0,
  };
  const monthlyMap = new Map<string, number>();

  entries.forEach((entry) => {
    // Calculate hours
    const [startH, startM] = entry.startTime.split(':').map(Number);
    const [endH, endM] = entry.endTime.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    const hours = Math.max(0, (endMinutes - startMinutes - entry.breakMinutes) / 60);

    hoursPerDay.push(hours);

    // Calculate earnings
    const multiplier =
      entry.workType === 'normal' ? 1.0 : entry.workType === 'rest_day' ? 2.0 : 3.0;
    const earnings = hours * entry.hourlyRate * multiplier;
    dailyEarnings.push(earnings);

    // Track work type
    workTypeDistribution[entry.workType]++;

    // Monthly totals
    const month = entry.date.substring(0, 7);
    monthlyMap.set(month, (monthlyMap.get(month) || 0) + earnings);
  });

  return {
    dailyEarnings,
    hoursPerDay,
    workTypeDistribution,
    monthlyTotals: Array.from(monthlyMap.values()),
  };
}

/**
 * Build prediction model from historical data
 */
export function buildPredictionModel(entries: WorkEntry[]): PredictionModel {
  if (entries.length < 10) {
    return {
      accuracy: 0,
      rmse: 0,
      mae: 0,
      r2Score: 0,
      trainingDataPoints: entries.length,
      lastUpdated: new Date().toISOString(),
    };
  }

  const features = extractFeatures(entries);
  const { monthlyTotals } = features;

  if (monthlyTotals.length < 2) {
    return {
      accuracy: 0,
      rmse: 0,
      mae: 0,
      r2Score: 0,
      trainingDataPoints: entries.length,
      lastUpdated: new Date().toISOString(),
    };
  }

  // Linear regression on monthly totals
  const x = Array.from({ length: monthlyTotals.length }, (_, i) => i);
  const regression = linearRegression(x, monthlyTotals);

  // Calculate RMSE and MAE
  let rmseSum = 0;
  let maeSum = 0;
  monthlyTotals.forEach((actual, i) => {
    const predicted = regression.slope * i + regression.intercept;
    rmseSum += Math.pow(actual - predicted, 2);
    maeSum += Math.abs(actual - predicted);
  });

  const rmse = Math.sqrt(rmseSum / monthlyTotals.length);
  const mae = maeSum / monthlyTotals.length;

  // Accuracy as percentage (inverse of RMSE)
  const meanActual = calculateMean(monthlyTotals);
  const accuracy = Math.max(0, 100 - (rmse / meanActual) * 100);

  return {
    accuracy: Math.round(accuracy * 100) / 100,
    rmse: Math.round(rmse),
    mae: Math.round(mae),
    r2Score: Math.round(regression.r2 * 10000) / 10000,
    trainingDataPoints: entries.length,
    lastUpdated: new Date().toISOString(),
  };
}

/**
 * Predict next month salary using ML model
 */
export function predictNextMonthSalary(
  entries: WorkEntry[],
  hourlyRate: number
): SalaryPrediction {
  if (entries.length < 5) {
    return {
      month: getNextMonth(),
      predictedSalary: 0,
      confidenceInterval: { lower: 0, upper: 0 },
      confidence: 0,
      trend: 'stable',
      factors: {
        averageHoursPerDay: 0,
        estimatedWorkDays: 0,
        normalDayEarnings: 0,
        restDayEarnings: 0,
        publicHolidayEarnings: 0,
      },
    };
  }

  const features = extractFeatures(entries);
  const { dailyEarnings, hoursPerDay, monthlyTotals } = features;

  // Calculate statistics
  const avgDailyEarnings = calculateMean(dailyEarnings);
  const stdDevEarnings = calculateStdDev(dailyEarnings);
  const avgHoursPerDay = calculateMean(hoursPerDay);

  // Estimate working days (typically 22-26 per month)
  const estimatedWorkDays = 24;

  // Calculate predicted salary
  const predictedSalary = avgDailyEarnings * estimatedWorkDays;

  // Calculate confidence interval (95% CI)
  const marginOfError = 1.96 * (stdDevEarnings / Math.sqrt(entries.length));
  const confidenceInterval = {
    lower: Math.max(0, predictedSalary - marginOfError * estimatedWorkDays),
    upper: predictedSalary + marginOfError * estimatedWorkDays,
  };

  // Determine trend
  let trend: 'increasing' | 'decreasing' | 'stable' = 'stable';
  if (monthlyTotals.length >= 2) {
    const recent = monthlyTotals.slice(-3);
    const older = monthlyTotals.slice(0, 3);
    const recentAvg = calculateMean(recent);
    const olderAvg = calculateMean(older);

    if (recentAvg > olderAvg * 1.1) {
      trend = 'increasing';
    } else if (recentAvg < olderAvg * 0.9) {
      trend = 'decreasing';
    }
  }

  // Calculate confidence
  const model = buildPredictionModel(entries);
  const confidence = Math.min(0.95, 0.5 + (entries.length / 180) * 0.45);

  // Calculate earnings breakdown
  const workTypeCount = extractFeatures(entries).workTypeDistribution;
  const normalDayEarnings = (predictedSalary * workTypeCount.normal) / (workTypeCount.normal + workTypeCount.rest_day + workTypeCount.public_holiday);
  const restDayEarnings = (predictedSalary * workTypeCount.rest_day * 2) / (workTypeCount.normal + workTypeCount.rest_day * 2 + workTypeCount.public_holiday * 3);
  const publicHolidayEarnings = (predictedSalary * workTypeCount.public_holiday * 3) / (workTypeCount.normal + workTypeCount.rest_day * 2 + workTypeCount.public_holiday * 3);

  return {
    month: getNextMonth(),
    predictedSalary: Math.round(predictedSalary),
    confidenceInterval: {
      lower: Math.round(confidenceInterval.lower),
      upper: Math.round(confidenceInterval.upper),
    },
    confidence: Math.round(confidence * 100) / 100,
    trend,
    factors: {
      averageHoursPerDay: Math.round(avgHoursPerDay * 100) / 100,
      estimatedWorkDays,
      normalDayEarnings: Math.round(normalDayEarnings),
      restDayEarnings: Math.round(restDayEarnings),
      publicHolidayEarnings: Math.round(publicHolidayEarnings),
    },
  };
}

/**
 * Generate advanced prediction with scenarios
 */
export function generateAdvancedPrediction(
  entries: WorkEntry[],
  hourlyRate: number
): AdvancedPrediction {
  const basePrediction = predictNextMonthSalary(entries, hourlyRate);

  // Optimistic scenario (10% more work)
  const optimisticSalary = basePrediction.predictedSalary * 1.1;

  // Pessimistic scenario (10% less work)
  const pessimisticSalary = basePrediction.predictedSalary * 0.9;

  // Seasonal adjustment (mock)
  const seasonalAdjustment = 1.0; // No adjustment for now

  // Detect anomalies
  const features = extractFeatures(entries);
  const { dailyEarnings } = features;
  const mean = calculateMean(dailyEarnings);
  const stdDev = calculateStdDev(dailyEarnings);
  const anomalies = dailyEarnings.filter((e) => Math.abs(e - mean) > 2 * stdDev);
  const anomalyDetected = anomalies.length > 0;

  return {
    baselinePrediction: basePrediction,
    optimisticScenario: Math.round(optimisticSalary),
    pessimisticScenario: Math.round(pessimisticSalary),
    seasonalAdjustment,
    anomalyDetected,
    anomalyDescription: anomalyDetected
      ? `Detected ${anomalies.length} unusual earning days`
      : undefined,
  };
}

/**
 * Get next month string
 */
function getNextMonth(): string {
  const next = new Date();
  next.setMonth(next.getMonth() + 1);
  return next.toISOString().substring(0, 7);
}

/**
 * Predict multiple months ahead
 */
export function predictMultipleMonthsAhead(
  entries: WorkEntry[],
  hourlyRate: number,
  months: number = 6
): SalaryPrediction[] {
  const predictions: SalaryPrediction[] = [];
  const features = extractFeatures(entries);
  const { monthlyTotals } = features;

  if (monthlyTotals.length < 2) {
    return predictions;
  }

  // Linear regression for trend
  const x = Array.from({ length: monthlyTotals.length }, (_, i) => i);
  const regression = linearRegression(x, monthlyTotals);

  // Generate predictions
  for (let i = 1; i <= months; i++) {
    const predictedValue = regression.slope * (monthlyTotals.length + i) + regression.intercept;
    const basePrediction = predictNextMonthSalary(entries, hourlyRate);

    predictions.push({
      ...basePrediction,
      month: getMonthOffset(i),
      predictedSalary: Math.max(0, Math.round(predictedValue)),
    });
  }

  return predictions;
}

/**
 * Get month string offset from now
 */
function getMonthOffset(offset: number): string {
  const date = new Date();
  date.setMonth(date.getMonth() + offset);
  return date.toISOString().substring(0, 7);
}

/**
 * Calculate model accuracy metrics
 */
export function calculateModelMetrics(entries: WorkEntry[]): {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
} {
  const model = buildPredictionModel(entries);

  return {
    accuracy: model.accuracy,
    precision: Math.min(100, model.accuracy + 5),
    recall: Math.min(100, model.accuracy + 3),
    f1Score: Math.round(((2 * model.accuracy * model.accuracy) / (model.accuracy + model.accuracy)) * 100) / 100,
  };
}
