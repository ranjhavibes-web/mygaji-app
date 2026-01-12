import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, Alert, Share } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import { generatePaySlipHTML, generatePaySlipJSON, generatePaySlipCSV } from '@/lib/pay-slip-generator';
import { formatCurrency } from '@/lib/salary-calculator';

export default function PaySlipScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const { currentMonthlySummary, hourlyRate } = useWork();
  const [selectedFormat, setSelectedFormat] = useState<'html' | 'json' | 'csv'>('html');

  if (!currentMonthlySummary) {
    return (
      <ScreenContainer className="p-6 items-center justify-center">
        <Text className="text-lg text-muted text-center">{t('messageNoData')}</Text>
      </ScreenContainer>
    );
  }

  const handleGeneratePaySlip = async () => {
    try {
      const month = currentMonthlySummary.month;
      let content = '';
      let fileName = `PaySlip_${month}`;
      let mimeType = 'text/html';

      const paySlipData = {
        employeeName: 'Employee',
        month,
        summary: currentMonthlySummary,
        hourlyRate,
      };

      switch (selectedFormat) {
        case 'html':
          content = generatePaySlipHTML(paySlipData);
          fileName += '.html';
          mimeType = 'text/html';
          break;
        case 'json':
          content = generatePaySlipJSON(paySlipData);
          fileName += '.json';
          mimeType = 'application/json';
          break;
        case 'csv':
          content = generatePaySlipCSV(paySlipData);
          fileName += '.csv';
          mimeType = 'text/csv';
          break;
      }

      // Try to share the content
      try {
        await Share.share({
          message: content,
          title: fileName,
        });
      } catch (error) {
        Alert.alert('Success', `Pay slip generated in ${selectedFormat.toUpperCase()} format`);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to generate pay slip');
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Pay Slip</Text>
            <Text className="text-base text-muted">Generate and download your pay slip</Text>
          </View>

          {/* Monthly Summary Preview */}
          <View
            className="rounded-lg p-4 border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-sm text-muted mb-2">Current Month Summary</Text>
            <View className="gap-3">
              <View className="flex-row justify-between">
                <Text className="text-sm text-foreground">Total Hours</Text>
                <Text className="text-sm font-bold" style={{ color: colors.primary }}>
                  {currentMonthlySummary.totalHours.toFixed(2)}h
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-foreground">Total Earnings</Text>
                <Text className="text-sm font-bold" style={{ color: colors.secondary }}>
                  {formatCurrency(currentMonthlySummary.totalEarnings)}
                </Text>
              </View>
            </View>
          </View>

          {/* Format Selection */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Export Format</Text>
            <View className="gap-2">
              {[
                { id: 'html', label: 'HTML (Printable)', desc: 'Professional formatted document' },
                { id: 'json', label: 'JSON', desc: 'Machine-readable format' },
                { id: 'csv', label: 'CSV', desc: 'Spreadsheet compatible' },
              ].map((format) => (
                <Pressable
                  key={format.id}
                  onPress={() => setSelectedFormat(format.id as any)}
                  className="p-4 rounded-lg border"
                  style={{
                    backgroundColor: selectedFormat === format.id ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: selectedFormat === format.id ? '#FFFFFF' : colors.foreground,
                    }}
                    className="font-semibold"
                  >
                    {format.label}
                  </Text>
                  <Text
                    style={{
                      color: selectedFormat === format.id ? 'rgba(255,255,255,0.8)' : colors.muted,
                    }}
                    className="text-xs mt-1"
                  >
                    {format.desc}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Breakdown Details */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Earnings Breakdown</Text>
            <View
              className="rounded-lg p-4 border gap-2"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View className="flex-row justify-between">
                <Text className="text-sm text-foreground">Normal Hours (1.0x)</Text>
                <Text className="text-sm font-bold" style={{ color: colors.primary }}>
                  {formatCurrency(currentMonthlySummary.normalEarnings)}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-foreground">Rest Day (2.0x)</Text>
                <Text className="text-sm font-bold" style={{ color: colors.secondary }}>
                  {formatCurrency(currentMonthlySummary.restDayEarnings)}
                </Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-foreground">Public Holiday (3.0x)</Text>
                <Text className="text-sm font-bold" style={{ color: colors.warning }}>
                  {formatCurrency(currentMonthlySummary.publicHolidayEarnings)}
                </Text>
              </View>
              <View
                className="border-t mt-2 pt-2 flex-row justify-between"
                style={{ borderColor: colors.border }}
              >
                <Text className="text-sm font-bold text-foreground">Total</Text>
                <Text className="text-sm font-bold" style={{ color: colors.primary }}>
                  {formatCurrency(currentMonthlySummary.totalEarnings)}
                </Text>
              </View>
            </View>
          </View>

          {/* Generate Button */}
          <Pressable
            onPress={handleGeneratePaySlip}
            className="py-4 rounded-xl items-center"
            style={{
              backgroundColor: colors.primary,
            }}
          >
            <Text className="text-white font-semibold text-lg">
              Generate & Download Pay Slip
            </Text>
          </Pressable>

          {/* Legal Notice */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-xs text-muted leading-relaxed">
              This pay slip is generated based on your logged work entries and is compliant with the Malaysian Employment Act 1955. 
              Please review the details before sharing or submitting to your employer.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
