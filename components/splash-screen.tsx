import React, { useEffect, useState } from 'react';
import { View, Text, Image, Animated, Easing } from 'react-native';
import { useColors } from '@/hooks/use-colors';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onComplete?: () => void;
  duration?: number;
}

/**
 * Professional Splash Screen with animated logo and country flags
 * Features:
 * - Animated blinking logo (MyGaji)
 * - Sequential flag animations (Malaysia, Pakistan, India, Bangladesh)
 * - Professional corporate styling
 */
export function SplashScreen({ onComplete, duration = 4000 }: SplashScreenProps) {
  const colors = useColors();
  const [logoOpacity] = useState(new Animated.Value(0));
  const [flag1Scale] = useState(new Animated.Value(0));
  const [flag2Scale] = useState(new Animated.Value(0));
  const [flag3Scale] = useState(new Animated.Value(0));
  const [flag4Scale] = useState(new Animated.Value(0));

  useEffect(() => {
    // Logo blink animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 0.3,
          duration: 600,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    ).start();

    // Sequential flag animations
    Animated.sequence([
      Animated.timing(flag1Scale, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(flag2Scale, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(flag3Scale, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(flag4Scale, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();

    // Complete splash screen after duration
    const timer = setTimeout(() => {
      onComplete?.();
    }, duration);

    return () => clearTimeout(timer);
  }, [logoOpacity, flag1Scale, flag2Scale, flag3Scale, flag4Scale, onComplete, duration]);

  return (
    <View
      className="flex-1 items-center justify-center"
      style={{ backgroundColor: colors.primary }}
    >
      {/* Main Logo */}
      <Animated.View
        style={{
          opacity: logoOpacity,
          marginBottom: 40,
        }}
      >
        <Image
          source={require('@/assets/images/icon.png')}
          style={{
            width: 120,
            height: 120,
            borderRadius: 24,
          }}
        />
      </Animated.View>

      {/* App Name */}
      <Text
        className="text-4xl font-bold mb-8"
        style={{ color: '#FFFFFF' }}
      >
        MyGaji
      </Text>

      {/* Tagline */}
      <Text
        className="text-base mb-12 text-center px-6"
        style={{ color: 'rgba(255, 255, 255, 0.8)' }}
      >
        Track Your Earnings with Precision
      </Text>

      {/* Country Flags Container */}
      <View className="flex-row gap-4">
        {/* Malaysia Flag */}
        <Animated.View
          style={{
            transform: [{ scale: flag1Scale }],
          }}
        >
          <View
            className="w-12 h-12 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <Text className="text-2xl">🇲🇾</Text>
          </View>
        </Animated.View>

        {/* Pakistan Flag */}
        <Animated.View
          style={{
            transform: [{ scale: flag2Scale }],
          }}
        >
          <View
            className="w-12 h-12 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <Text className="text-2xl">🇵🇰</Text>
          </View>
        </Animated.View>

        {/* India Flag */}
        <Animated.View
          style={{
            transform: [{ scale: flag3Scale }],
          }}
        >
          <View
            className="w-12 h-12 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <Text className="text-2xl">🇮🇳</Text>
          </View>
        </Animated.View>

        {/* Bangladesh Flag */}
        <Animated.View
          style={{
            transform: [{ scale: flag4Scale }],
          }}
        >
          <View
            className="w-12 h-12 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
          >
            <Text className="text-2xl">🇧🇩</Text>
          </View>
        </Animated.View>
      </View>

      {/* Loading indicator */}
      <View className="absolute bottom-12">
        <Text
          className="text-sm"
          style={{ color: 'rgba(255, 255, 255, 0.6)' }}
        >
          Loading...
        </Text>
      </View>
    </View>
  );
}
