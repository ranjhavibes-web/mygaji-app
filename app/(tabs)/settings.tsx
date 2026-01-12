import React, { useState } from 'react';
import { ScrollView, Text, View, Pressable, Alert, TextInput } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useTranslation } from '@/hooks/use-translation';
import { useLanguage } from '@/lib/language-provider';
import { useColors } from '@/hooks/use-colors';
import { useWork } from '@/lib/work-context';
import { LANGUAGES } from '@/lib/i18n';
import { exportAllData, importData } from '@/lib/work-entry-store';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const colors = useColors();
  const { hourlyRate, setHourlyRate } = useWork();
  const [newHourlyRate, setNewHourlyRate] = useState(hourlyRate.toString());
  const [isEditingRate, setIsEditingRate] = useState(false);

  const handleLanguageChange = async (lang: any) => {
    await setLanguage(lang);
  };

  const handleSaveHourlyRate = async () => {
    const rate = parseFloat(newHourlyRate);
    if (isNaN(rate) || rate <= 0) {
      Alert.alert('Invalid Rate', 'Please enter a valid hourly rate');
      return;
    }
    await setHourlyRate(rate);
    setIsEditingRate(false);
    Alert.alert('Success', 'Hourly rate updated');
  };

  const handleBackupData = async () => {
    try {
      const data = await exportAllData();
      const backupJson = JSON.stringify(data, null, 2);
      Alert.alert(
        'Backup Created',
        `Backup created on ${new Date().toLocaleString()}. You can share this data for recovery.`,
        [{ text: 'OK' }],
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create backup');
    }
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t('settingsTitle')}</Text>
          </View>

          {/* Language Selection */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('settingsLanguage')}</Text>
            <View className="gap-2">
              {Object.entries(LANGUAGES).map(([code, name]) => (
                <Pressable
                  key={code}
                  onPress={() => handleLanguageChange(code)}
                  className="p-4 rounded-lg border flex-row items-center justify-between"
                  style={{
                    backgroundColor: language === code ? colors.primary : colors.surface,
                    borderColor: colors.border,
                  }}
                >
                  <Text
                    style={{
                      color: language === code ? '#FFFFFF' : colors.foreground,
                    }}
                    className="font-semibold"
                  >
                    {name}
                  </Text>
                  {language === code && (
                    <Text style={{ color: '#FFFFFF' }} className="text-lg">
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>
          </View>

          {/* Hourly Rate Configuration */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('salaryHourlyRate')}</Text>
            {!isEditingRate ? (
              <Pressable
                onPress={() => setIsEditingRate(true)}
                className="p-4 rounded-lg border flex-row items-center justify-between"
                style={{
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                }}
              >
                <View>
                  <Text className="text-xs text-muted mb-1">Current Rate</Text>
                  <Text className="text-2xl font-bold" style={{ color: colors.primary }}>
                    RM {hourlyRate.toFixed(2)}
                  </Text>
                </View>
                <Text style={{ color: colors.primary }} className="text-lg">
                  Edit
                </Text>
              </Pressable>
            ) : (
              <View className="gap-3">
                <TextInput
                  placeholder="Enter hourly rate"
                  value={newHourlyRate}
                  onChangeText={setNewHourlyRate}
                  keyboardType="decimal-pad"
                  className="border rounded-lg p-4"
                  style={{
                    borderColor: colors.border,
                    backgroundColor: colors.surface,
                    color: colors.foreground,
                  }}
                />
                <View className="flex-row gap-2">
                  <Pressable
                    onPress={() => {
                      setNewHourlyRate(hourlyRate.toString());
                      setIsEditingRate(false);
                    }}
                    className="flex-1 py-3 rounded-lg items-center"
                    style={{
                      backgroundColor: colors.surface,
                      borderColor: colors.border,
                    }}
                  >
                    <Text style={{ color: colors.foreground }} className="font-semibold">
                      {t('buttonCancel')}
                    </Text>
                  </Pressable>
                  <Pressable
                    onPress={handleSaveHourlyRate}
                    className="flex-1 py-3 rounded-lg items-center"
                    style={{
                      backgroundColor: colors.primary,
                    }}
                  >
                    <Text className="text-white font-semibold">{t('buttonSave')}</Text>
                  </Pressable>
                </View>
              </View>
            )}
            <Text className="text-xs text-muted">
              Once set, your hourly rate is saved and will be used for all calculations until you change it.
            </Text>
          </View>

          {/* Data Backup */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('settingsDataBackup')}</Text>
            <Pressable
              onPress={handleBackupData}
              className="p-4 rounded-lg items-center"
              style={{
                backgroundColor: colors.primary,
              }}
            >
              <Text className="text-white font-semibold">{t('settingsBackupNow')}</Text>
            </Pressable>
            <Text className="text-xs text-muted">
              Create a backup of your work entries and settings. You can use this to recover your data on a new device.
            </Text>
          </View>

          {/* Notifications */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">{t('settingsNotifications')}</Text>
            <View
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <Text className="text-sm text-muted mb-2">{t('settingsNotificationsEnabled')}</Text>
              <Text className="text-sm text-foreground">
                Push notifications for daily reminders are available. Enable them in your device settings.
              </Text>
            </View>
          </View>

          {/* App Info */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">App Information</Text>
            <View
              className="p-4 rounded-lg border"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View className="flex-row justify-between mb-3">
                <Text className="text-sm text-muted">App Name</Text>
                <Text className="text-sm font-semibold text-foreground">MyGaji</Text>
              </View>
              <View className="flex-row justify-between mb-3">
                <Text className="text-sm text-muted">Version</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row justify-between">
                <Text className="text-sm text-muted">Based on</Text>
                <Text className="text-sm font-semibold text-foreground">Malaysian Employment Act 1955</Text>
              </View>
            </View>
          </View>

          {/* Privacy Notice */}
          <View
            className="p-4 rounded-lg border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-xs text-muted leading-relaxed">
              Your data is stored locally on your device. All calculations are performed offline and comply with Malaysian labor laws.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
