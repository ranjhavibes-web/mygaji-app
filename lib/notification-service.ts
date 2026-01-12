import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTIFICATION_SETTINGS_KEY = 'mygaji_notification_settings';
const LAST_DAILY_REMINDER_KEY = 'mygaji_last_daily_reminder';

export interface NotificationSettings {
  dailyRemindersEnabled: boolean;
  reminderTime: string; // HH:MM format
  documentExpiryAlertsEnabled: boolean;
  expiryAlertDays: number; // Alert X days before expiry
}

const DEFAULT_SETTINGS: NotificationSettings = {
  dailyRemindersEnabled: true,
  reminderTime: '20:00', // 8 PM
  documentExpiryAlertsEnabled: true,
  expiryAlertDays: 30,
};

/**
 * Initialize notification service
 */
export async function initializeNotifications() {
  try {
    // Request notification permissions
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.warn('Notification permissions not granted');
      return false;
    }

    // Set notification handler
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: true,
        shouldShowList: true,
      }),
    });

    return true;
  } catch (error) {
    console.error('Failed to initialize notifications:', error);
    return false;
  }
}

/**
 * Get notification settings
 */
export async function getNotificationSettings(): Promise<NotificationSettings> {
  try {
    const settings = await AsyncStorage.getItem(NOTIFICATION_SETTINGS_KEY);
    return settings ? JSON.parse(settings) : DEFAULT_SETTINGS;
  } catch (error) {
    console.error('Failed to get notification settings:', error);
    return DEFAULT_SETTINGS;
  }
}

/**
 * Update notification settings
 */
export async function updateNotificationSettings(
  settings: Partial<NotificationSettings>,
): Promise<void> {
  try {
    const current = await getNotificationSettings();
    const updated = { ...current, ...settings };
    await AsyncStorage.setItem(NOTIFICATION_SETTINGS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Failed to update notification settings:', error);
    throw error;
  }
}

/**
 * Schedule daily reminder for missing time entry
 */
export async function scheduleDailyReminder(): Promise<void> {
  try {
    const settings = await getNotificationSettings();
    if (!settings.dailyRemindersEnabled) {
      return;
    }

    // Cancel existing reminders
    await Notifications.cancelAllScheduledNotificationsAsync();

    const [hours, minutes] = settings.reminderTime.split(':').map(Number);

    // Schedule for next occurrence of the reminder time
    const now = new Date();
    const reminderDate = new Date();
    reminderDate.setHours(hours, minutes, 0, 0);

    // If the time has already passed today, schedule for tomorrow
    if (reminderDate <= now) {
      reminderDate.setDate(reminderDate.getDate() + 1);
    }

    const secondsUntilReminder = Math.floor((reminderDate.getTime() - now.getTime()) / 1000);

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Daily Work Entry Reminder',
        body: "Don't forget to log your work hours for today!",
        data: { type: 'daily_reminder' },
      },
      trigger: {
        type: 'time',
        seconds: Math.max(1, secondsUntilReminder),
        repeats: true,
      } as any,
    });

    console.log(`Daily reminder scheduled for ${settings.reminderTime}`);
  } catch (error) {
    console.error('Failed to schedule daily reminder:', error);
  }
}

/**
 * Send immediate notification for testing
 */
export async function sendTestNotification(title: string, body: string): Promise<void> {
  try {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        data: { type: 'test' },
      },
      trigger: {
        type: 'time',
        seconds: 1,
      } as any,
    });
  } catch (error) {
    console.error('Failed to send test notification:', error);
    throw error;
  }
}

/**
 * Send document expiry alert
 */
export async function sendDocumentExpiryAlert(documentName: string, daysUntilExpiry: number): Promise<void> {
  try {
    const settings = await getNotificationSettings();
    if (!settings.documentExpiryAlertsEnabled) {
      return;
    }

    const message =
      daysUntilExpiry === 0
        ? `${documentName} expires today!`
        : `${documentName} expires in ${daysUntilExpiry} days`;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Document Expiry Alert',
        body: message,
        data: { type: 'document_expiry', documentName },
      },
      trigger: {
        type: 'time',
        seconds: 1,
      } as any,
    });
  } catch (error) {
    console.error('Failed to send document expiry alert:', error);
  }
}

/**
 * Check if daily reminder was already sent today
 */
export async function hasDailyReminderBeenSent(): Promise<boolean> {
  try {
    const lastReminder = await AsyncStorage.getItem(LAST_DAILY_REMINDER_KEY);
    if (!lastReminder) {
      return false;
    }

    const lastReminderDate = new Date(lastReminder);
    const today = new Date();

    return (
      lastReminderDate.getFullYear() === today.getFullYear() &&
      lastReminderDate.getMonth() === today.getMonth() &&
      lastReminderDate.getDate() === today.getDate()
    );
  } catch (error) {
    console.error('Failed to check daily reminder status:', error);
    return false;
  }
}

/**
 * Mark daily reminder as sent
 */
export async function markDailyReminderAsSent(): Promise<void> {
  try {
    await AsyncStorage.setItem(LAST_DAILY_REMINDER_KEY, new Date().toISOString());
  } catch (error) {
    console.error('Failed to mark daily reminder as sent:', error);
  }
}

/**
 * Setup notification listeners
 */
export function setupNotificationListeners(
  onNotificationReceived?: (notification: Notifications.Notification) => void,
  onNotificationTapped?: (response: Notifications.NotificationResponse) => void,
) {
  // Listen for notifications when app is in foreground
  const notificationListener = Notifications.addNotificationReceivedListener((notification) => {
    console.log('Notification received:', notification);
    onNotificationReceived?.(notification);
  });

  // Listen for notification taps
  const responseListener = Notifications.addNotificationResponseReceivedListener((response) => {
    console.log('Notification tapped:', response);
    onNotificationTapped?.(response);
  });

  // Return cleanup function
  return () => {
    notificationListener.remove();
    responseListener.remove();
  };
}
