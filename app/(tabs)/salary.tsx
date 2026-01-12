import React, { useState, useEffect } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import { formatCurrency, formatHours } from '@/lib/salary-calculator';

export default function SalaryScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const { currentMonthlySummary, projectedMonthly, hourlyRate } = useWork();

  if (!currentMonthlySummary) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-lg text-muted text-center">{t('messageNoData')}</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t('salaryTitle')}</Text>
            <Text className="text-base text-muted">Current Month</Text>
          </View>

          {/* Hourly Rate Card */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-sm text-muted mb-2">{t('salaryHourlyRate')}</Text>
            <Text className="text-3xl font-bold" style={{ color: colors.primary }}>
              {formatCurrency(hourlyRate)}
            </Text>
          </View>

          {/* Hours Breakdown */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Hours Worked</Text>

            {/* Normal Hours */}
            <View
              className="p-4 rounded-lg border flex-row justify-between items-center"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View>
                <Text className="text-sm text-muted mb-1">{t('salaryNormalHours')}</Text>
                <Text className="text-2xl font-bold text-foreground">
                  {formatHours(currentMonthlySummary.normalHours)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-xs text-muted mb-1">1.0x</Text>
                <Text className="text-xl font-semibold" style={{ color: colors.primary }}>
                  {formatCurrency(currentMonthlySummary.normalEarnings)}
                </Text>
              </View>
            </View>

            {/* Rest Day OT */}
            <View
              className="p-4 rounded-lg border flex-row justify-between items-center"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View>
                <Text className="text-sm text-muted mb-1">{t('salaryRestDayOT')}</Text>
                <Text className="text-2xl font-bold text-foreground">
                  {formatHours(currentMonthlySummary.restDayHours)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-xs text-muted mb-1">2.0x</Text>
                <Text className="text-xl font-semibold" style={{ color: colors.secondary }}>
                  {formatCurrency(currentMonthlySummary.restDayEarnings)}
                </Text>
              </View>
            </View>

            {/* Public Holiday OT */}
            <View
              className="p-4 rounded-lg border flex-row justify-between items-center"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View>
                <Text className="text-sm text-muted mb-1">{t('salaryPublicHolidayOT')}</Text>
                <Text className="text-2xl font-bold text-foreground">
                  {formatHours(currentMonthlySummary.publicHolidayHours)}
                </Text>
              </View>
              <View className="items-end">
                <Text className="text-xs text-muted mb-1">3.0x</Text>
                <Text className="text-xl font-semibold" style={{ color: colors.warning }}>
                  {formatCurrency(currentMonthlySummary.publicHolidayEarnings)}
                </Text>
              </View>
            </View>
          </View>

          {/* Total Hours */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.primary,
              borderColor: colors.primary,
            }}
          >
            <Text className="text-sm text-white mb-2 opacity-80">{t('attendanceTotalHours')}</Text>
            <Text className="text-3xl font-bold text-white">
              {formatHours(currentMonthlySummary.totalHours)}
            </Text>
          </View>

          {/* Earnings Summary */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Earnings Summary</Text>

            {/* Current Month */}
            <View
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <Text className="text-sm text-muted mb-2">{t('salaryCurrentMonth')}</Text>
              <Text className="text-3xl font-bold" style={{ color: colors.primary }}>
                {formatCurrency(currentMonthlySummary.totalEarnings)}
              </Text>
            </View>

            {/* Projected Monthly */}
            <View
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <Text className="text-sm text-muted mb-2">{t('salaryProjectedMonth')}</Text>
              <Text className="text-3xl font-bold" style={{ color: colors.secondary }}>
                {formatCurrency(projectedMonthly)}
              </Text>
            </View>
          </View>

          {/* Malaysian Labor Law Notice */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-xs text-muted leading-relaxed">
              Calculations based on Malaysian Employment Act 1955. Rest Day and Public Holiday overtime rates are as per legal requirements.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
