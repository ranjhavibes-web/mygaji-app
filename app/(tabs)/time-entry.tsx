import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { TimePicker } from '@/components/time-picker';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import { WorkEntry } from '@/lib/salary-calculator';

export default function TimeEntryScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const colors = useColors();
  const { addWorkEntry, hourlyRate } = useWork();

  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('17:00');
  const [breakMinutes, setBreakMinutes] = useState(60);
  const [workType, setWorkType] = useState<'normal' | 'rest_day' | 'public_holiday'>('normal');
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveEntry = async () => {
    if (hourlyRate === 0) {
      Alert.alert(
        'Hourly Rate Required',
        'Please set your hourly rate in Settings first.',
        [{ text: 'OK' }],
      );
      return;
    }

    try {
      setIsLoading(true);
      const today = new Date();
      const dateString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

      const entry: WorkEntry = {
        date: dateString,
        startTime,
        endTime,
        breakMinutes,
        workType,
        hourlyRate,
      };

      await addWorkEntry(entry);

      Alert.alert(
        t('messageSuccess'),
        t('timeEntrySaved'),
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        t('messageError'),
        t('timeEntryError'),
        [{ text: 'OK' }],
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Pressable onPress={() => router.back()}>
              <Text style={{ color: colors.primary }} className="text-lg font-semibold">← {t('buttonBack')}</Text>
            </Pressable>
            <Text className="text-3xl font-bold text-foreground">{t('timeEntryTitle')}</Text>
          </View>

          {/* Work Type Selection */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('timeEntryWorkType')}</Text>
            <View className="gap-2">
              {[
                { id: 'normal', label: t('timeEntryNormalDay') },
                { id: 'rest_day', label: t('timeEntryRestDay') },
                { id: 'public_holiday', label: t('timeEntryPublicHoliday') },
              ].map((type) => (
                <Pressable
                  key={type.id}
                  onPress={() => setWorkType(type.id as any)}
                  className="p-4 rounded-lg border"
                  style={{
                    backgroundColor: workType === type.id ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: workType === type.id ? '#FFFFFF' : colors.foreground,
                    }}
                    className="font-semibold"
                  >
                    {type.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Time Pickers */}
          <TimePicker
            value={startTime}
            onChange={setStartTime}
            label={t('timeEntryStartTime')}
          />

          <TimePicker
            value={endTime}
            onChange={setEndTime}
            label={t('timeEntryEndTime')}
          />

          {/* Break Time */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('timeEntryBreakTime')}</Text>
            <View className="flex-row gap-2">
              {[0, 30, 60, 90].map((minutes) => (
                <Pressable
                  key={minutes}
                  onPress={() => setBreakMinutes(minutes)}
                  className="flex-1 py-3 rounded-lg items-center border"
                  style={{
                    backgroundColor: breakMinutes === minutes ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: breakMinutes === minutes ? '#FFFFFF' : colors.foreground,
                    }}
                    className="font-semibold"
                  >
                    {minutes}m
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Summary */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-sm text-muted mb-2">Summary</Text>
            <View className="flex-row justify-between">
              <View>
                <Text className="text-xs text-muted mb-1">{t('timeEntryTotalHours')}</Text>
                <Text className="text-2xl font-bold text-foreground">
                  {Math.round(
                    (parseInt(endTime.split(':')[0]) - parseInt(startTime.split(':')[0]) +
                      (parseInt(endTime.split(':')[1]) - parseInt(startTime.split(':')[1])) / 60 -
                      breakMinutes / 60) *
                      10,
                  ) / 10}
                  h
                </Text>
              </View>
              <View>
                <Text className="text-xs text-muted mb-1">Estimated Earnings</Text>
                <Text className="text-2xl font-bold" style={{ color: colors.secondary }}>
                  RM{' '}
                  {(
                    (parseInt(endTime.split(':')[0]) - parseInt(startTime.split(':')[0]) +
                      (parseInt(endTime.split(':')[1]) - parseInt(startTime.split(':')[1])) / 60 -
                      breakMinutes / 60) *
                    hourlyRate *
                    (workType === 'normal' ? 1 : workType === 'rest_day' ? 2 : 3)
                  ).toFixed(2)}
                </Text>
              </View>
            </View>
          </View>

          {/* Save Button */}
          <Pressable
            onPress={handleSaveEntry}
            disabled={isLoading}
            className="py-4 rounded-xl items-center"
            style={{
              backgroundColor: colors.primary,
              opacity: isLoading ? 0.6 : 1,
            }}
          >
            <Text className="text-white font-semibold text-lg">
              {isLoading ? 'Saving...' : t('timeEntryConfirm')}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
