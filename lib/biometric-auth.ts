import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BIOMETRIC_ENABLED_KEY = 'mygaji_biometric_enabled';
const FALLBACK_PIN_KEY = 'mygaji_fallback_pin';
const BIOMETRIC_TYPE_KEY = 'mygaji_biometric_type';

export type BiometricType = 'fingerprint' | 'face' | 'iris' | 'none';

/**
 * Check if device supports biometric authentication
 */
export async function isBiometricAvailable(): Promise<boolean> {
  try {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    return compatible;
  } catch (error) {
    console.error('Failed to check biometric availability:', error);
    return false;
  }
}

/**
 * Get supported biometric types on device
 */
export async function getSupportedBiometrics(): Promise<BiometricType[]> {
  try {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    if (!compatible) return [];

    const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
    const supported: BiometricType[] = [];

    if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      supported.push('fingerprint');
    }
    if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      supported.push('face');
    }
    if (types.includes(LocalAuthentication.AuthenticationType.IRIS)) {
      supported.push('iris');
    }

    return supported;
  } catch (error) {
    console.error('Failed to get supported biometrics:', error);
    return [];
  }
}

/**
 * Check if biometric authentication is enabled
 */
export async function isBiometricEnabled(): Promise<boolean> {
  try {
    const enabled = await AsyncStorage.getItem(BIOMETRIC_ENABLED_KEY);
    return enabled === 'true';
  } catch (error) {
    console.error('Failed to check biometric status:', error);
    return false;
  }
}

/**
 * Enable biometric authentication
 */
export async function enableBiometric(): Promise<boolean> {
  try {
    const available = await isBiometricAvailable();
    if (!available) {
      throw new Error('Biometric authentication not available on this device');
    }

    const supported = await getSupportedBiometrics();
    if (supported.length === 0) {
      throw new Error('No supported biometric types found');
    }

    // Test biometric authentication
    const authenticated = await LocalAuthentication.authenticateAsync({
      disableDeviceFallback: false,
    });

    if (authenticated.success) {
      await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, 'true');
      await AsyncStorage.setItem(BIOMETRIC_TYPE_KEY, supported[0]);
      return true;
    }

    return false;
  } catch (error) {
    console.error('Failed to enable biometric:', error);
    return false;
  }
}

/**
 * Disable biometric authentication
 */
export async function disableBiometric(): Promise<void> {
  try {
    await AsyncStorage.setItem(BIOMETRIC_ENABLED_KEY, 'false');
    await AsyncStorage.removeItem(BIOMETRIC_TYPE_KEY);
  } catch (error) {
    console.error('Failed to disable biometric:', error);
  }
}

/**
 * Authenticate using biometric
 */
export async function authenticateWithBiometric(): Promise<boolean> {
  try {
    const enabled = await isBiometricEnabled();
    if (!enabled) {
      return false;
    }

    const authenticated = await LocalAuthentication.authenticateAsync({
      disableDeviceFallback: false,
    });

    return authenticated.success;
  } catch (error) {
    console.error('Biometric authentication failed:', error);
    return false;
  }
}

/**
 * Set fallback PIN
 */
export async function setFallbackPIN(pin: string): Promise<boolean> {
  try {
    if (pin.length < 4) {
      throw new Error('PIN must be at least 4 digits');
    }

    // In production, this should be hashed
    await SecureStore.setItemAsync(FALLBACK_PIN_KEY, pin);
    return true;
  } catch (error) {
    console.error('Failed to set fallback PIN:', error);
    return false;
  }
}

/**
 * Verify fallback PIN
 */
export async function verifyFallbackPIN(pin: string): Promise<boolean> {
  try {
    const storedPin = await SecureStore.getItemAsync(FALLBACK_PIN_KEY);
    return storedPin === pin;
  } catch (error) {
    console.error('Failed to verify PIN:', error);
    return false;
  }
}

/**
 * Get biometric type
 */
export async function getBiometricType(): Promise<BiometricType> {
  try {
    const type = await AsyncStorage.getItem(BIOMETRIC_TYPE_KEY);
    return (type as BiometricType) || 'none';
  } catch (error) {
    console.error('Failed to get biometric type:', error);
    return 'none';
  }
}

/**
 * Get biometric type label
 */
export function getBiometricTypeLabel(type: BiometricType): string {
  switch (type) {
    case 'fingerprint':
      return 'Fingerprint';
    case 'face':
      return 'Face ID';
    case 'iris':
      return 'Iris Scan';
    default:
      return 'None';
  }
}

/**
 * Reset biometric authentication
 */
export async function resetBiometric(): Promise<void> {
  try {
    await AsyncStorage.removeItem(BIOMETRIC_ENABLED_KEY);
    await AsyncStorage.removeItem(BIOMETRIC_TYPE_KEY);
    await SecureStore.deleteItemAsync(FALLBACK_PIN_KEY);
  } catch (error) {
    console.error('Failed to reset biometric:', error);
  }
}
