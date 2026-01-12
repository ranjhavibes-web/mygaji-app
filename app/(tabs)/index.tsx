import { ScrollView, Text, View, TouchableOpacity, Image, Pressable } from "react-native";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { SplashScreen } from "@/components/splash-screen";
import { useTranslation } from "@/hooks/use-translation";
import { useColors } from "@/hooks/use-colors";
import { useWork } from "@/lib/work-context";
import { formatCurrency } from "@/lib/salary-calculator";

export default function HomeScreen() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(true);
  const { t } = useTranslation();
  const colors = useColors();
  const { currentMonthlySummary, projectedMonthly } = useWork();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <ScreenContainer className="p-6">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex-1 gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t('homeWelcome')}</Text>
            <Text className="text-base text-muted">{t('appTagline')}</Text>
          </View>

          {/* Earnings Card */}
          <View
            className="rounded-2xl p-6 border"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
            }}
          >
            <Text className="text-sm text-muted mb-2">{t('homeEarningsThisMonth')}</Text>
            <Text className="text-4xl font-bold mb-4" style={{ color: colors.primary }}>
              {formatCurrency(currentMonthlySummary?.totalEarnings || 0)}
            </Text>
            <View className="h-2 bg-background rounded-full overflow-hidden">
              <View
                className="h-full rounded-full"
                style={{
                  width: projectedMonthly > 0 ? `${Math.min(100, (currentMonthlySummary?.totalEarnings || 0) / projectedMonthly * 100)}%` : '0%',
                  backgroundColor: colors.secondary,
                }}
              />
            </View>
          </View>

          {/* Quick Entry Button */}
          <Pressable
            onPress={() => router.push('/(tabs)/time-entry')}
            className="py-4 rounded-xl items-center"
            style={{
              backgroundColor: colors.primary,
            }}
          >
            <Text className="text-white font-semibold text-lg">{t('homeQuickEntry')}</Text>
          </Pressable>

          {/* Today's Summary */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">Today</Text>
            <View
              className="rounded-xl p-4 border"
              style={{
                backgroundColor: colors.surface,
                borderColor: colors.border,
              }}
            >
              <View className="flex-row justify-between mb-3">
                <View>
                  <Text className="text-xs text-muted mb-1">{t('homeTodayHours')}</Text>
                  <Text className="text-2xl font-bold text-foreground">0h</Text>
                </View>
                <View>
                  <Text className="text-xs text-muted mb-1">{t('homeOvertimeMultiplier')}</Text>
                  <Text className="text-2xl font-bold" style={{ color: colors.secondary }}>1.0x</Text>
                </View>
              </View>
              <View className="border-t" style={{ borderColor: colors.border }}>
                <Text className="text-xs text-muted mt-3 mb-1">{t('homeEstimatedEarnings')}</Text>
                <Text className="text-xl font-semibold" style={{ color: colors.primary }}>
                  {formatCurrency(0)}
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
