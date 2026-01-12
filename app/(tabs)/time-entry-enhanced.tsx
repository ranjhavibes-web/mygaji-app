import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, Alert, Animated } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import * as Haptics from 'expo-haptics';

interface TimePickerState {
  hour: number;
  minute: number;
  period: 'AM' | 'PM';
}

export default function TimeEntryEnhancedScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const { addWorkEntry, hourlyRate } = useWork();

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [startTime, setStartTime] = useState<TimePickerState>({ hour: 9, minute: 0, period: 'AM' });
  const [endTime, setEndTime] = useState<TimePickerState>({ hour: 5, minute: 0, period: 'PM' });
  const [breakMinutes, setBreakMinutes] = useState(0);
  const [workType, setWorkType] = useState<'normal' | 'rest_day' | 'public_holiday'>('normal');
  const [isLoading, setIsLoading] = useState(false);

  // Animation values
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const convertTo24Hour = (time: TimePickerState): string => {
    let hour = time.hour;
    if (time.period === 'PM' && hour !== 12) {
      hour += 12;
    } else if (time.period === 'AM' && hour === 12) {
      hour = 0;
    }
    return `${hour.toString().padStart(2, '0')}:${time.minute.toString().padStart(2, '0')}`;
  };

  const calculateHours = (): number => {
    const start24 = convertTo24Hour(startTime);
    const end24 = convertTo24Hour(endTime);

    const [startHour, startMin] = start24.split(':').map(Number);
    const [endHour, endMin] = end24.split(':').map(Number);

    let hours = endHour - startHour + (endMin - startMin) / 60;
    if (hours < 0) hours += 24;

    return Math.max(0, hours - breakMinutes / 60);
  };

  const handleAddEntry = async () => {
    if (!selectedDate) {
      Alert.alert('Error', 'Please select a date');
      return;
    }

    try {
      setIsLoading(true);
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      const start24 = convertTo24Hour(startTime);
      const end24 = convertTo24Hour(endTime);

      await addWorkEntry({
        date: selectedDate,
        startTime: start24,
        endTime: end24,
        breakMinutes,
        workType,
        hourlyRate,
      });

      Alert.alert('Success', 'Work entry added successfully!');

      // Reset form
      setStartTime({ hour: 9, minute: 0, period: 'AM' });
      setEndTime({ hour: 5, minute: 0, period: 'PM' });
      setBreakMinutes(0);
      setWorkType('normal');
      setSelectedDate(new Date().toISOString().split('T')[0]);
    } catch (error) {
      Alert.alert('Error', 'Failed to add work entry');
    } finally {
      setIsLoading(false);
    }
  };

  const TimeSelector = ({
    label,
    time,
    onChange,
  }: {
    label: string;
    time: TimePickerState;
    onChange: (time: TimePickerState) => void;
  }) => (
    <View className="gap-3">
      <Text className="text-sm font-semibold text-muted">{label}</Text>
      <View
        className="rounded-2xl p-6 gap-4"
        style={{
          backgroundColor: colors.surface,
          borderWidth: 2,
          borderColor: colors.primary,
        }}
      >
        {/* Hour Selector */}
        <View className="gap-2">
          <Text className="text-xs text-muted text-center">Hour</Text>
          <View className="flex-row items-center justify-between gap-2">
            <Pressable
              onPress={() => {
                const newHour = time.hour === 1 ? 12 : time.hour - 1;
                onChange({ ...time, hour: newHour });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              className="flex-1 py-3 rounded-xl items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="text-white text-xl font-bold">−</Text>
            </Pressable>
            <View className="flex-1 items-center">
              <Text className="text-4xl font-bold" style={{ color: colors.primary }}>
                {time.hour.toString().padStart(2, '0')}
              </Text>
            </View>
            <Pressable
              onPress={() => {
                const newHour = time.hour === 12 ? 1 : time.hour + 1;
                onChange({ ...time, hour: newHour });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              className="flex-1 py-3 rounded-xl items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="text-white text-xl font-bold">+</Text>
            </Pressable>
          </View>
        </View>

        {/* Minute Selector */}
        <View className="gap-2">
          <Text className="text-xs text-muted text-center">Minute</Text>
          <View className="flex-row items-center justify-between gap-2">
            <Pressable
              onPress={() => {
                const newMin = time.minute === 0 ? 45 : time.minute - 15;
                onChange({ ...time, minute: newMin });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              className="flex-1 py-3 rounded-xl items-center"
              style={{ backgroundColor: colors.secondary }}
            >
              <Text className="text-white text-xl font-bold">−</Text>
            </Pressable>
            <View className="flex-1 items-center">
              <Text className="text-4xl font-bold" style={{ color: colors.secondary }}>
                {time.minute.toString().padStart(2, '0')}
              </Text>
            </View>
            <Pressable
              onPress={() => {
                const newMin = time.minute === 45 ? 0 : time.minute + 15;
                onChange({ ...time, minute: newMin });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              }}
              className="flex-1 py-3 rounded-xl items-center"
              style={{ backgroundColor: colors.secondary }}
            >
              <Text className="text-white text-xl font-bold">+</Text>
            </Pressable>
          </View>
        </View>

        {/* AM/PM Toggle */}
        <View className="flex-row gap-2">
          {['AM', 'PM'].map((period) => (
            <Pressable
              key={period}
              onPress={() => {
                onChange({ ...time, period: period as 'AM' | 'PM' });
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              }}
              className="flex-1 py-3 rounded-xl items-center border-2"
              style={{
                backgroundColor: time.period === period ? colors.primary : colors.surface,
                borderColor: colors.primary,
              }}
            >
              <Text
                className="text-lg font-bold"
                style={{
                  color: time.period === period ? '#FFFFFF' : colors.primary,
                }}
              >
                {period}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Display Time */}
        <View className="items-center py-3 rounded-lg" style={{ backgroundColor: colors.background }}>
          <Text className="text-2xl font-bold text-foreground">
            {time.hour.toString().padStart(2, '0')}:{time.minute.toString().padStart(2, '0')} {time.period}
          </Text>
        </View>
      </View>
    </View>
  );

  const hours = calculateHours();

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">Log Work Hours</Text>
            <Text className="text-base text-muted">Easy time entry with 12-hour format</Text>
          </View>

          {/* Start Time */}
          <TimeSelector label="Start Time" time={startTime} onChange={setStartTime} />

          {/* End Time */}
          <TimeSelector label="End Time" time={endTime} onChange={setEndTime} />

          {/* Break Time */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted">Break Time (minutes)</Text>
            <View className="flex-row gap-2">
              {[0, 30, 60, 90].map((mins) => (
                <Pressable
                  key={mins}
                  onPress={() => {
                    setBreakMinutes(mins);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  }}
                  className="flex-1 py-3 rounded-xl items-center border-2"
                  style={{
                    backgroundColor: breakMinutes === mins ? colors.secondary : colors.surface,
                    borderColor: breakMinutes === mins ? colors.secondary : colors.border,
                  }}
                >
                  <Text
                    className="font-bold"
                    style={{
                      color: breakMinutes === mins ? '#FFFFFF' : colors.foreground,
                    }}
                  >
                    {mins}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Work Type */}
          <View className="gap-3">
            <Text className="text-sm font-semibold text-muted">Work Type</Text>
            <View className="gap-2">
              {[
                { id: 'normal', label: 'Normal Day (1.0x)', color: colors.primary },
                { id: 'rest_day', label: 'Rest Day (2.0x)', color: colors.secondary },
                { id: 'public_holiday', label: 'Public Holiday (3.0x)', color: '#F59E0B' },
              ].map((type) => (
                <Pressable
                  key={type.id}
                  onPress={() => {
                    setWorkType(type.id as any);
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  }}
                  className="py-4 rounded-xl items-center border-2"
                  style={{
                    backgroundColor: workType === type.id ? type.color : colors.surface,
                    borderColor: type.color,
                  }}
                >
                  <Text
                    className="font-bold text-lg"
                    style={{
                      color: workType === type.id ? '#FFFFFF' : colors.foreground,
                    }}
                  >
                    {type.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Summary */}
          <View
            className="rounded-2xl p-6 gap-3"
            style={{
              backgroundColor: colors.surface,
              borderLeftWidth: 4,
              borderLeftColor: colors.primary,
            }}
          >
            <View className="flex-row justify-between">
              <Text className="text-sm text-muted">Total Hours</Text>
              <Text className="text-2xl font-bold" style={{ color: colors.primary }}>
                {hours.toFixed(2)}h
              </Text>
            </View>
            <View className="flex-row justify-between">
              <Text className="text-sm text-muted">Estimated Earnings</Text>
              <Text className="text-2xl font-bold" style={{ color: colors.secondary }}>
                RM {(hours * hourlyRate).toFixed(2)}
              </Text>
            </View>
          </View>

          {/* Add Button */}
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Pressable
              onPressIn={handlePressIn}
              onPressOut={handlePressOut}
              onPress={handleAddEntry}
              disabled={isLoading}
              className="py-5 rounded-2xl items-center"
              style={{
                backgroundColor: colors.primary,
                opacity: isLoading ? 0.6 : 1,
              }}
            >
              <Text className="text-white font-bold text-lg">
                {isLoading ? 'Adding Entry...' : 'Add Work Entry'}
              </Text>
            </Pressable>
          </Animated.View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
