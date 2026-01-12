import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, Animated, Dimensions } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { useTranslation } from '@/hooks/use-translation';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_COMPLETED_KEY = 'mygaji_onboarding_completed';

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { t } = useTranslation();
  const colors = useColors();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(1));

  const slides: OnboardingSlide[] = [
    {
      id: 1,
      title: 'Welcome to MyGaji',
      description: 'Track your work hours and earnings with 100% accuracy according to Malaysian Labor Law.',
      icon: '👋',
      color: colors.primary,
    },
    {
      id: 2,
      title: 'Log Your Work Hours',
      description: 'Easily add your daily work entries with start time, end time, and break duration. Support for normal days, rest days, and public holidays.',
      icon: '⏱️',
      color: colors.secondary,
    },
    {
      id: 3,
      title: 'View Your Earnings',
      description: 'Get detailed salary reports with breakdown by work type. See your earnings with correct overtime multipliers (1.0x, 2.0x, 3.0x).',
      icon: '💰',
      color: '#F59E0B',
    },
    {
      id: 4,
      title: 'Generate Pay Slips',
      description: 'Create professional pay slips in HTML, JSON, or CSV format. Share with your employer or keep for your records.',
      icon: '📄',
      color: '#10B981',
    },
  ];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      animateTransition(() => setCurrentSlide(currentSlide + 1));
    }
  };

  const handlePrevious = () => {
    if (currentSlide > 0) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      animateTransition(() => setCurrentSlide(currentSlide - 1));
    }
  };

  const handleSkip = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
    onComplete();
  };

  const handleFinish = async () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await AsyncStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
    onComplete();
  };

  const animateTransition = (callback: () => void) => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => callback());
  };

  const slide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <View style={{ backgroundColor: colors.background, flex: 1 }}>
      {/* Progress Bar */}
      <View
        className="h-1"
        style={{
          backgroundColor: colors.border,
        }}
      >
        <View
          style={{
            height: '100%',
            width: `${progress}%`,
            backgroundColor: slide.color,
          }}
        />
      </View>

      {/* Content */}
      <Animated.View
        style={{
          flex: 1,
          opacity: fadeAnim,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            alignItems: 'center',
            paddingHorizontal: 24,
            paddingVertical: 40,
          }}
        >
          <View className="items-center gap-8">
            {/* Icon */}
            <View
              className="w-24 h-24 rounded-full items-center justify-center"
              style={{
                backgroundColor: slide.color,
              }}
            >
              <Text className="text-6xl">{slide.icon}</Text>
            </View>

            {/* Title */}
            <Text
              className="text-4xl font-bold text-center"
              style={{ color: colors.foreground }}
            >
              {slide.title}
            </Text>

            {/* Description */}
            <Text
              className="text-lg text-center leading-relaxed"
              style={{ color: colors.muted }}
            >
              {slide.description}
            </Text>

            {/* Slide Indicators */}
            <View className="flex-row gap-2">
              {slides.map((_, index) => (
                <View
                  key={index}
                  style={{
                    width: index === currentSlide ? 24 : 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: index === currentSlide ? slide.color : colors.border,
                  }}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </Animated.View>

      {/* Navigation */}
      <View
        className="p-6 gap-3 border-t"
        style={{
          borderColor: colors.border,
          backgroundColor: colors.surface,
        }}
      >
        {/* Skip Button */}
        {currentSlide < slides.length - 1 && (
          <Pressable
            onPress={handleSkip}
            className="py-3 rounded-xl items-center"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: 1,
            }}
          >
            <Text style={{ color: colors.muted }} className="font-semibold">
              Skip Tutorial
            </Text>
          </Pressable>
        )}

        {/* Previous/Next Buttons */}
        <View className="flex-row gap-3">
          <Pressable
            onPress={handlePrevious}
            disabled={currentSlide === 0}
            className="flex-1 py-3 rounded-xl items-center"
            style={{
              backgroundColor: currentSlide === 0 ? colors.border : colors.primary,
              opacity: currentSlide === 0 ? 0.5 : 1,
            }}
          >
            <Text className="text-white font-semibold">← Previous</Text>
          </Pressable>

          {currentSlide < slides.length - 1 ? (
            <Pressable
              onPress={handleNext}
              className="flex-1 py-3 rounded-xl items-center"
              style={{
                backgroundColor: slide.color,
              }}
            >
              <Text className="text-white font-semibold">Next →</Text>
            </Pressable>
          ) : (
            <Pressable
              onPress={handleFinish}
              className="flex-1 py-3 rounded-xl items-center"
              style={{
                backgroundColor: '#10B981',
              }}
            >
              <Text className="text-white font-semibold">Get Started</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

/**
 * Check if onboarding has been completed
 */
export async function hasCompletedOnboarding(): Promise<boolean> {
  try {
    const completed = await AsyncStorage.getItem(ONBOARDING_COMPLETED_KEY);
    return completed === 'true';
  } catch (error) {
    console.error('Failed to check onboarding status:', error);
    return false;
  }
}

/**
 * Reset onboarding (for testing)
 */
export async function resetOnboarding(): Promise<void> {
  try {
    await AsyncStorage.removeItem(ONBOARDING_COMPLETED_KEY);
  } catch (error) {
    console.error('Failed to reset onboarding:', error);
  }
}
