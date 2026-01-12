import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface TimePickerProps {
  value?: string;
  onChange?: (time: string) => void;
  label?: string;
}

export function TimePicker({ value = '09:00', onChange, label }: TimePickerProps) {
  const colors = useColors();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedHour, setSelectedHour] = useState(parseInt(value.split(':')[0]));
  const [selectedMinute, setSelectedMinute] = useState(parseInt(value.split(':')[1]));
  const [isPM, setIsPM] = useState(selectedHour >= 12);

  const hours = Array.from({ length: 12 }, (_, i) => i + 1);
  const minutes = Array.from({ length: 60 }, (_, i) => i);

  const handleConfirm = () => {
    const hour = isPM && selectedHour !== 12 ? selectedHour + 12 : selectedHour === 12 && !isPM ? 0 : selectedHour;
    const timeString = `${String(hour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')}`;
    onChange?.(timeString);
    setIsOpen(false);
  };

  const displayTime = `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')} ${isPM ? 'PM' : 'AM'}`;

  return (
    <View className="mb-4">
      {label && (
        <Text
          className="text-sm font-semibold mb-2"
          style={{ color: colors.foreground }}
        >
          {label}
        </Text>
      )}

      <Pressable
        onPress={() => setIsOpen(!isOpen)}
        className="border rounded-lg p-4 flex-row items-center justify-between"
        style={{
          borderColor: colors.border,
          backgroundColor: colors.surface,
        }}
      >
        <Text
          className="text-lg font-semibold"
          style={{ color: colors.primary }}
        >
          {displayTime}
        </Text>
        <Text style={{ color: colors.muted }}>Clock</Text>
      </Pressable>

      {isOpen && (
        <View
          className="absolute top-20 left-0 right-0 bg-surface border rounded-lg p-4 z-50"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <View className="flex-row gap-4 mb-4">
            <View className="flex-1">
              <Text
                className="text-xs font-semibold mb-2 text-center"
                style={{ color: colors.muted }}
              >
                Hour
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {hours.map((hour) => (
                  <Pressable
                    key={hour}
                    onPress={() => setSelectedHour(hour)}
                    className="w-12 h-12 rounded-lg items-center justify-center"
                    style={{
                      backgroundColor: selectedHour === hour ? colors.primary : colors.background,
                    }}
                  >
                    <Text
                      className="font-semibold"
                      style={{
                        color: selectedHour === hour ? '#FFFFFF' : colors.foreground,
                      }}
                    >
                      {hour}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>

            <View className="flex-1">
              <Text
                className="text-xs font-semibold mb-2 text-center"
                style={{ color: colors.muted }}
              >
                Minute
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 8 }}
              >
                {minutes.map((minute) => (
                  <Pressable
                    key={minute}
                    onPress={() => setSelectedMinute(minute)}
                    className="w-12 h-12 rounded-lg items-center justify-center"
                    style={{
                      backgroundColor: selectedMinute === minute ? colors.primary : colors.background,
                    }}
                  >
                    <Text
                      className="font-semibold text-xs"
                      style={{
                        color: selectedMinute === minute ? '#FFFFFF' : colors.foreground,
                      }}
                    >
                      {String(minute).padStart(2, '0')}
                    </Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          </View>

          <View className="flex-row gap-2 mb-4">
            <Pressable
              onPress={() => setIsPM(false)}
              className="flex-1 py-2 rounded-lg items-center"
              style={{
                backgroundColor: !isPM ? colors.primary : colors.background,
              }}
            >
              <Text
                className="font-semibold"
                style={{
                  color: !isPM ? '#FFFFFF' : colors.foreground,
                }}
              >
                AM
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setIsPM(true)}
              className="flex-1 py-2 rounded-lg items-center"
              style={{
                backgroundColor: isPM ? colors.primary : colors.background,
              }}
            >
              <Text
                className="font-semibold"
                style={{
                  color: isPM ? '#FFFFFF' : colors.foreground,
                }}
              >
                PM
              </Text>
            </Pressable>
          </View>

          <Pressable
            onPress={handleConfirm}
            className="py-3 rounded-lg items-center"
            style={{
              backgroundColor: colors.primary,
            }}
          >
            <Text className="font-semibold text-white">Confirm</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
