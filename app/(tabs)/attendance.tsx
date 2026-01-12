import React, { useState, useEffect } from 'react';
import { ScrollView, Text, View, Pressable, FlatList } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import { formatCurrency, formatHours, getWorkTypeLabel } from '@/lib/salary-calculator';

export default function AttendanceScreen() {
  const { t } = useTranslation();
  const colors = useColors();
  const { workEntries } = useWork();
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  });
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Get entries for selected month
  const monthEntries = workEntries.filter((entry) => entry.date.startsWith(selectedMonth));

  // Get selected date entry
  const selectedEntry = selectedDate ? monthEntries.find((e) => e.date === selectedDate) : null;

  // Get calendar days for the month
  const getCalendarDays = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  };

  const calendarDays = getCalendarDays();
  const hasEntry = (day: number) => {
    const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
    return monthEntries.some((e) => e.date === dateStr);
  };

  const handlePrevMonth = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const prevMonth = month === 1 ? 12 : month - 1;
    const prevYear = month === 1 ? year - 1 : year;
    setSelectedMonth(`${prevYear}-${String(prevMonth).padStart(2, '0')}`);
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    const [year, month] = selectedMonth.split('-').map(Number);
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    setSelectedMonth(`${nextYear}-${String(nextMonth).padStart(2, '0')}`);
    setSelectedDate(null);
  };

  const monthName = new Date(`${selectedMonth}-01`).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t('attendanceTitle')}</Text>
            <Text className="text-base text-muted">{monthName}</Text>
          </View>

          {/* Month Navigation */}
          <View className="flex-row justify-between items-center gap-4">
            <Pressable
              onPress={handlePrevMonth}
              className="px-4 py-2 rounded-lg"
              style={{ backgroundColor: colors.surface }}
            >
              <Text style={{ color: colors.primary }} className="font-semibold">
                ← Prev
              </Text>
            </Pressable>
            <Text className="text-lg font-semibold text-foreground">{monthName}</Text>
            <Pressable
              onPress={handleNextMonth}
              className="px-4 py-2 rounded-lg"
              style={{ backgroundColor: colors.surface }}
            >
              <Text style={{ color: colors.primary }} className="font-semibold">
                Next →
              </Text>
            </Pressable>
          </View>

          {/* Calendar Grid */}
          <View
            className="rounded-lg p-4 border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            {/* Day Headers */}
            <View className="flex-row mb-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <View key={day} className="flex-1 items-center">
                  <Text className="text-xs font-semibold text-muted">{day}</Text>
                </View>
              ))}
            </View>

            {/* Calendar Days */}
            <View>
              {Array.from({ length: Math.ceil(calendarDays.length / 7) }).map((_, weekIndex) => (
                <View key={weekIndex} className="flex-row mb-2">
                  {calendarDays.slice(weekIndex * 7, (weekIndex + 1) * 7).map((day, dayIndex) => (
                    <Pressable
                      key={dayIndex}
                      onPress={() => {
                        if (day) {
                          const dateStr = `${selectedMonth}-${String(day).padStart(2, '0')}`;
                          setSelectedDate(dateStr);
                        }
                      }}
                      className="flex-1 aspect-square items-center justify-center rounded-lg mb-2"
                      style={{
                        backgroundColor: day
                          ? selectedDate === `${selectedMonth}-${String(day).padStart(2, '0')}`
                            ? colors.primary
                            : hasEntry(day)
                            ? colors.secondary
                            : colors.background
                          : 'transparent',
                      }}
                    >
                      {day && (
                        <Text
                          style={{
                            color:
                              selectedDate === `${selectedMonth}-${String(day).padStart(2, '0')}`
                                ? '#FFFFFF'
                                : hasEntry(day)
                                ? '#FFFFFF'
                                : colors.foreground,
                          }}
                          className="font-semibold text-sm"
                        >
                          {day}
                        </Text>
                      )}
                    </Pressable>
                  ))}
                </View>
              ))}
            </View>
          </View>

          {/* Selected Date Details */}
          {selectedEntry && (
            <View
              className="rounded-lg p-4 border gap-3"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <Text className="text-lg font-semibold text-foreground">{selectedDate}</Text>
              <View className="border-t" style={{ borderColor: colors.border }} />

              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs text-muted mb-1">Work Type</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {getWorkTypeLabel(selectedEntry.workType)}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-xs text-muted mb-1">Hours</Text>
                  <Text className="text-sm font-semibold" style={{ color: colors.primary }}>
                    {formatHours(
                      Math.round(
                        (parseInt(selectedEntry.endTime.split(':')[0]) -
                          parseInt(selectedEntry.startTime.split(':')[0]) +
                          (parseInt(selectedEntry.endTime.split(':')[1]) -
                            parseInt(selectedEntry.startTime.split(':')[1])) /
                            60 -
                          selectedEntry.breakMinutes / 60) *
                          10,
                      ) / 10,
                    )}
                  </Text>
                </View>
              </View>

              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs text-muted mb-1">Time</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {selectedEntry.startTime} - {selectedEntry.endTime}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-xs text-muted mb-1">Break</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {selectedEntry.breakMinutes}m
                  </Text>
                </View>
              </View>

              <View className="border-t pt-3" style={{ borderColor: colors.border }}>
                <Text className="text-xs text-muted mb-1">Earnings</Text>
                <Text className="text-lg font-bold" style={{ color: colors.secondary }}>
                  {formatCurrency(
                    Math.round(
                      (parseInt(selectedEntry.endTime.split(':')[0]) -
                        parseInt(selectedEntry.startTime.split(':')[0]) +
                        (parseInt(selectedEntry.endTime.split(':')[1]) -
                          parseInt(selectedEntry.startTime.split(':')[1])) /
                          60 -
                        selectedEntry.breakMinutes / 60) *
                        selectedEntry.hourlyRate *
                        (selectedEntry.workType === 'normal'
                          ? 1
                          : selectedEntry.workType === 'rest_day'
                          ? 2
                          : 3) *
                        100,
                    ) / 100,
                  )}
                </Text>
              </View>
            </View>
          )}

          {/* Monthly Summary */}
          {monthEntries.length > 0 && (
            <View
              className="rounded-lg p-4 border gap-3"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <Text className="text-lg font-semibold text-foreground">{t('attendanceMonthlySummary')}</Text>
              <View className="border-t" style={{ borderColor: colors.border }} />

              <View className="flex-row justify-between">
                <View>
                  <Text className="text-xs text-muted mb-1">{t('attendanceTotalHours')}</Text>
                  <Text className="text-lg font-bold text-foreground">
                    {formatHours(
                      monthEntries.reduce(
                        (sum, entry) =>
                          sum +
                          (parseInt(entry.endTime.split(':')[0]) -
                            parseInt(entry.startTime.split(':')[0]) +
                            (parseInt(entry.endTime.split(':')[1]) -
                              parseInt(entry.startTime.split(':')[1])) /
                              60 -
                            entry.breakMinutes / 60),
                        0,
                      ),
                    )}
                  </Text>
                </View>
                <View className="items-end">
                  <Text className="text-xs text-muted mb-1">Entries</Text>
                  <Text className="text-lg font-bold" style={{ color: colors.primary }}>
                    {monthEntries.length}
                  </Text>
                </View>
              </View>
            </View>
          )}

          {monthEntries.length === 0 && (
            <View className="items-center py-8">
              <Text className="text-muted text-center">{t('messageNoData')}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
