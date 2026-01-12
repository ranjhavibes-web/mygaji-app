import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  Pressable,
  TextInput,
  ScrollView,
  Alert,
  Switch,
} from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useTranslation } from '@/hooks/use-translation';
import { WorkEntry } from '@/lib/salary-calculator';
import * as Haptics from 'expo-haptics';

export interface EditEntryModalProps {
  visible: boolean;
  entry: (WorkEntry & { id: string }) | null;
  onClose: () => void;
  onSave: (entry: WorkEntry & { id: string }) => Promise<void>;
  onDelete: (entryId: string) => Promise<void>;
  hourlyRate: number;
}

export function EditEntryModal({
  visible,
  entry,
  onClose,
  onSave,
  onDelete,
  hourlyRate,
}: EditEntryModalProps) {
  const { t } = useTranslation();
  const colors = useColors();
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [breakMinutes, setBreakMinutes] = useState('0');
  const [workType, setWorkType] = useState<'normal' | 'rest_day' | 'public_holiday'>('normal');
  const [customHourlyRate, setCustomHourlyRate] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (entry) {
      setDate(entry.date);
      setStartTime(entry.startTime);
      setEndTime(entry.endTime);
      setBreakMinutes(entry.breakMinutes.toString());
      setWorkType(entry.workType);
      setCustomHourlyRate(entry.hourlyRate.toString());
    }
  }, [entry, visible]);

  const handleSave = async () => {
    if (!entry) return;

    if (!date || !startTime || !endTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    try {
      setIsLoading(true);
              await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      const updatedEntry: WorkEntry & { id: string } = {
        ...entry,
        date,
        startTime,
        endTime,
        breakMinutes: parseInt(breakMinutes) || 0,
        workType,
        hourlyRate: parseFloat(customHourlyRate) || hourlyRate,
      };

      await onSave(updatedEntry);
      Alert.alert('Success', 'Entry updated successfully');
      onClose();
    } catch (error) {
      Alert.alert('Error', 'Failed to update entry');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = () => {
    if (!entry) return;

    Alert.alert('Delete Entry', 'Are you sure you want to delete this entry?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Delete',
        onPress: async () => {
          try {
            setIsLoading(true);
                await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await onDelete(entry.id);
            Alert.alert('Success', 'Entry deleted successfully');
            onClose();
          } catch (error) {
            Alert.alert('Error', 'Failed to delete entry');
          } finally {
            setIsLoading(false);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  const getWorkTypeLabel = (type: string) => {
    switch (type) {
      case 'normal':
        return 'Normal Day (1.0x)';
      case 'rest_day':
        return 'Rest Day (2.0x)';
      case 'public_holiday':
        return 'Public Holiday (3.0x)';
      default:
        return 'Normal Day';
    }
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false}>
      <View style={{ backgroundColor: colors.background, flex: 1 }}>
        {/* Header */}
        <View
          className="px-6 py-4 border-b"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-foreground">Edit Entry</Text>
            <Pressable
              onPress={onClose}
              className="px-4 py-2 rounded-lg"
              style={{ backgroundColor: colors.surface }}
            >
              <Text style={{ color: colors.primary }} className="font-semibold">
                ✕
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Content */}
        <ScrollView className="flex-1 p-6">
          <View className="gap-6">
            {/* Date */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">Date</Text>
              <TextInput
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
                className="border rounded-lg p-4"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.surface,
                  color: colors.foreground,
                }}
              />
            </View>

            {/* Start Time */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">Start Time</Text>
              <TextInput
                value={startTime}
                onChangeText={setStartTime}
                placeholder="HH:MM"
                className="border rounded-lg p-4"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.surface,
                  color: colors.foreground,
                }}
              />
            </View>

            {/* End Time */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">End Time</Text>
              <TextInput
                value={endTime}
                onChangeText={setEndTime}
                placeholder="HH:MM"
                className="border rounded-lg p-4"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.surface,
                  color: colors.foreground,
                }}
              />
            </View>

            {/* Break Minutes */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">Break Time (minutes)</Text>
              <View className="flex-row gap-2">
                {[0, 30, 60, 90].map((mins) => (
                  <Pressable
                    key={mins}
                    onPress={() => setBreakMinutes(mins.toString())}
                    className="flex-1 py-3 rounded-lg items-center border"
                    style={{
                      backgroundColor:
                        breakMinutes === mins.toString() ? colors.primary : colors.surface,
                      borderColor: colors.border,
                    }}
                  >
                    <Text
                      style={{
                        color: breakMinutes === mins.toString() ? '#FFFFFF' : colors.foreground,
                      }}
                      className="font-semibold"
                    >
                      {mins}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Work Type */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">Work Type</Text>
              <View className="gap-2">
                {['normal', 'rest_day', 'public_holiday'].map((type) => (
                  <Pressable
                    key={type}
                    onPress={() => setWorkType(type as any)}
                    className="p-4 rounded-lg border"
                    style={{
                      backgroundColor: workType === type ? colors.primary : colors.surface,
                      borderColor: colors.border,
                    }}
                  >
                    <Text
                      style={{
                        color: workType === type ? '#FFFFFF' : colors.foreground,
                      }}
                      className="font-semibold"
                    >
                      {getWorkTypeLabel(type)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Hourly Rate */}
            <View className="gap-2">
              <Text className="text-sm font-semibold text-muted">Hourly Rate (RM)</Text>
              <TextInput
                value={customHourlyRate}
                onChangeText={setCustomHourlyRate}
                placeholder="Enter hourly rate"
                keyboardType="decimal-pad"
                className="border rounded-lg p-4"
                style={{
                  borderColor: colors.border,
                  backgroundColor: colors.surface,
                  color: colors.foreground,
                }}
              />
              <Text className="text-xs text-muted">
                Default rate: RM {hourlyRate.toFixed(2)}/hour
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View
          className="p-6 border-t gap-3 flex-row"
          style={{
            borderColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <Pressable
            onPress={handleDelete}
            disabled={isLoading}
            className="flex-1 py-4 rounded-xl items-center"
            style={{
              backgroundColor: '#EF4444',
              opacity: isLoading ? 0.5 : 1,
            }}
          >
            <Text className="text-white font-semibold">Delete</Text>
          </Pressable>
          <Pressable
            onPress={handleSave}
            disabled={isLoading}
            className="flex-1 py-4 rounded-xl items-center"
            style={{
              backgroundColor: colors.primary,
              opacity: isLoading ? 0.5 : 1,
            }}
          >
            <Text className="text-white font-semibold">{isLoading ? 'Saving...' : 'Save'}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
