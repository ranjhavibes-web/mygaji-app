import { useState, useEffect } from 'react';
import { View, Text, Pressable, TextInput, ScrollView, ActivityIndicator } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useTranslation } from '@/hooks/use-translation';
import {
  isBiometricAvailable,
  authenticateWithBiometric,
  getBiometricType,
  getBiometricTypeLabel,
} from '@/lib/biometric-auth';
import { signInWithEmail, getCurrentUser } from '@/lib/firebase-manager';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';

export default function BiometricLoginScreen() {
  const colors = useColors();
  const { t } = useTranslation();
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [biometricType, setBiometricType] = useState<string>('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'biometric' | 'email' | 'pin'>('biometric');
  const [error, setError] = useState('');

  useEffect(() => {
    checkBiometric();
  }, []);

  const checkBiometric = async () => {
    const available = await isBiometricAvailable();
    setBiometricAvailable(available);

    if (available) {
      const type = await getBiometricType();
      setBiometricType(getBiometricTypeLabel(type));
    }
  };

  const handleBiometricLogin = async () => {
    try {
      setLoading(true);
      setError('');

      const authenticated = await authenticateWithBiometric();
      if (authenticated) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        setError('Biometric authentication failed');
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (err) {
      setError(String(err));
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    try {
      setLoading(true);
      setError('');

      if (!email || !password) {
        setError('Email and password are required');
        return;
      }

      const user = await signInWithEmail(email, password);
      if (user) {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        setError('Invalid email or password');
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (err) {
      setError(String(err));
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setLoading(false);
    }
  };

  const handlePINLogin = async () => {
    try {
      setLoading(true);
      setError('');

      if (!pin || pin.length < 4) {
        setError('PIN must be at least 4 digits');
        return;
      }

      // Mock PIN verification
      if (pin === '1234') {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.replace('/(tabs)');
      } else {
        setError('Invalid PIN');
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (err) {
      setError(String(err));
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer className="bg-gradient-to-b from-primary to-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 justify-center px-6 py-8">
          {/* Logo */}
          <View className="items-center mb-12">
            <View
              className="w-24 h-24 rounded-3xl items-center justify-center mb-4"
              style={{ backgroundColor: colors.surface }}
            >
              <Text className="text-5xl">🔐</Text>
            </View>
            <Text className="text-3xl font-bold text-white mb-2">MyGaji</Text>
            <Text className="text-white text-center opacity-80">Secure Login</Text>
          </View>

          {/* Login Method Tabs */}
          <View className="flex-row gap-2 mb-8">
            {biometricAvailable && (
              <Pressable
                onPress={() => setLoginMethod('biometric')}
                style={({ pressed }) => [
                  {
                    flex: 1,
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 12,
                    backgroundColor:
                      loginMethod === 'biometric' ? colors.secondary : colors.surface,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Text
                  className={`text-center font-semibold ${
                    loginMethod === 'biometric' ? 'text-white' : 'text-foreground'
                  }`}
                >
                  {biometricType}
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={() => setLoginMethod('email')}
              style={({ pressed }) => [
                {
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                  backgroundColor: loginMethod === 'email' ? colors.secondary : colors.surface,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text
                className={`text-center font-semibold ${
                  loginMethod === 'email' ? 'text-white' : 'text-foreground'
                }`}
              >
                Email
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setLoginMethod('pin')}
              style={({ pressed }) => [
                {
                  flex: 1,
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                  backgroundColor: loginMethod === 'pin' ? colors.secondary : colors.surface,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text
                className={`text-center font-semibold ${
                  loginMethod === 'pin' ? 'text-white' : 'text-foreground'
                }`}
              >
                PIN
              </Text>
            </Pressable>
          </View>

          {/* Error Message */}
          {error && (
            <View className="bg-red-100 border border-red-400 rounded-lg p-4 mb-6">
              <Text className="text-red-800 font-medium">{error}</Text>
            </View>
          )}

          {/* Biometric Login */}
          {loginMethod === 'biometric' && biometricAvailable && (
            <View className="gap-4">
              <Pressable
                onPress={handleBiometricLogin}
                disabled={loading}
                style={({ pressed }) => [
                  {
                    paddingVertical: 16,
                    paddingHorizontal: 24,
                    borderRadius: 12,
                    backgroundColor: colors.secondary,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-center text-white font-bold text-lg">
                    Login with {biometricType}
                  </Text>
                )}
              </Pressable>

              <Text className="text-center text-muted text-sm mt-4">
                Tap your {biometricType.toLowerCase()} to authenticate
              </Text>
            </View>
          )}

          {/* Email Login */}
          {loginMethod === 'email' && (
            <View className="gap-4">
              <View>
                <Text className="text-foreground font-semibold mb-2">Email</Text>
                <TextInput
                  placeholder="Enter your email"
                  placeholderTextColor={colors.muted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!loading}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: colors.border,
                    color: colors.foreground,
                    backgroundColor: colors.surface,
                  }}
                />
              </View>

              <View>
                <Text className="text-foreground font-semibold mb-2">Password</Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: colors.border,
                    backgroundColor: colors.surface,
                    paddingRight: 12,
                  }}
                >
                  <TextInput
                    placeholder="Enter your password"
                    placeholderTextColor={colors.muted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    editable={!loading}
                    style={{
                      flex: 1,
                      paddingVertical: 12,
                      paddingHorizontal: 16,
                      color: colors.foreground,
                    }}
                  />
                  <Pressable onPress={() => setShowPassword(!showPassword)}>
                    <Text className="text-lg">{showPassword ? '👁️' : '👁️‍🗨️'}</Text>
                  </Pressable>
                </View>
              </View>

              <Pressable
                onPress={handleEmailLogin}
                disabled={loading}
                style={({ pressed }) => [
                  {
                    paddingVertical: 16,
                    paddingHorizontal: 24,
                    borderRadius: 12,
                    backgroundColor: colors.secondary,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-center text-white font-bold text-lg">Login</Text>
                )}
              </Pressable>
            </View>
          )}

          {/* PIN Login */}
          {loginMethod === 'pin' && (
            <View className="gap-4">
              <View>
                <Text className="text-foreground font-semibold mb-2">Enter PIN</Text>
                <TextInput
                  placeholder="Enter 4-digit PIN"
                  placeholderTextColor={colors.muted}
                  value={pin}
                  onChangeText={setPin}
                  keyboardType="numeric"
                  secureTextEntry
                  maxLength={6}
                  editable={!loading}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 8,
                    borderWidth: 1,
                    borderColor: colors.border,
                    color: colors.foreground,
                    backgroundColor: colors.surface,
                    fontSize: 24,
                    letterSpacing: 8,
                    textAlign: 'center',
                  }}
                />
              </View>

              <Pressable
                onPress={handlePINLogin}
                disabled={loading}
                style={({ pressed }) => [
                  {
                    paddingVertical: 16,
                    paddingHorizontal: 24,
                    borderRadius: 12,
                    backgroundColor: colors.secondary,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-center text-white font-bold text-lg">Login</Text>
                )}
              </Pressable>

              <Text className="text-center text-muted text-sm">Demo PIN: 1234</Text>
            </View>
          )}

          {/* Footer */}
          <View className="mt-12 pt-8 border-t border-border">
            <Text className="text-center text-muted text-xs">
              Your data is encrypted and secure
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
