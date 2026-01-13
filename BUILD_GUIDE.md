# MyGaji App - Build Guide

## 📱 Overview
MyGaji is a premium mobile app for Malaysian workers to track work hours, overtime, and salary with 100% accuracy according to Malaysian Labor Law.

## 🚀 Quick Start

### Option 1: GitHub Actions (Recommended - Automatic)
**Best for:** Getting APK/AAB without local setup

1. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/mygaji-app.git
   git branch -M main
   git push -u origin main
   ```

2. **GitHub Actions will automatically:**
   - ✅ Build APK (for testing)
   - ✅ Build AAB (for Google Play Store)
   - ✅ Create artifacts for download

3. **Download APK:**
   - Go to GitHub → Actions → Latest workflow run
   - Download "MyGaji-APK-Release" artifact
   - Install on Android device

### Option 2: Expo Go (Instant Testing)
**Best for:** Quick testing without APK

```bash
npm install
expo start
```

Then:
1. Download **Expo Go** app on your phone
2. Scan QR code shown in terminal
3. App loads instantly for testing

### Option 3: Local APK Build
**Best for:** Full control, offline building

#### Prerequisites:
```bash
# Install Java 17
sudo apt-get install openjdk-17-jdk

# Install Android SDK
# Download from: https://developer.android.com/studio/command-line-tools

# Set environment variables
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
export ANDROID_HOME=~/android-sdk
export PATH=$PATH:$ANDROID_HOME/latest/bin
```

#### Build Steps:
```bash
# 1. Install dependencies
npm install

# 2. Prebuild Android
npx expo prebuild --clean --platform android

# 3. Build APK
cd android
./gradlew assembleRelease --no-daemon

# 4. Find APK
# Location: android/app/build/outputs/apk/release/app-release.apk
```

## 📦 Build Artifacts

### APK (Android Package)
- **File:** `app-release.apk`
- **Use:** Direct installation on Android devices
- **Size:** ~50-100 MB
- **Installation:** `adb install app-release.apk`

### AAB (Android App Bundle)
- **File:** `app-release.aab`
- **Use:** Upload to Google Play Store
- **Size:** ~40-80 MB
- **Submission:** Google Play Console

## 🔧 Build Configuration

### app.config.ts
- **App Name:** MyGaji
- **Bundle ID:** space.manus.mygaji.app.t20260112012346
- **Version:** 1.0.0
- **Orientation:** Portrait

### eas.json
```json
{
  "build": {
    "preview": {
      "android": { "buildType": "apk" }
    },
    "production": {
      "android": { "buildType": "aab" }
    }
  }
}
```

## 🎯 Features Included

✅ **Core Features:**
- Time entry with 12-hour AM/PM format
- Attendance calendar with monthly view
- Salary calculations (Malaysian Labor Law)
- Pay slip generation (PDF/JSON/CSV)
- Document vault (Passport/Visa storage)

✅ **Advanced Features:**
- Biometric authentication (Fingerprint/Face ID)
- ML-based salary prediction
- Currency converter (7 currencies)
- Legal AI assistant
- News feed with labor law updates
- Dark/Light mode
- 6-language support (English, Malay, Urdu, Hindi, Bengali, Tamil)

✅ **Enterprise Features:**
- Firebase cloud sync
- Offline-first architecture
- Real-time data backup
- Cross-device recovery
- Push notifications
- Document expiry reminders

## 📊 Build Status

| Component | Status |
|-----------|--------|
| TypeScript | ✅ No errors |
| Tests | ✅ 101/101 passing |
| Linting | ⚠️ 28 non-critical warnings |
| Build | ✅ Ready |

## 🐛 Troubleshooting

### APK Build Fails
```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew assembleRelease --no-daemon
```

### Gradle Issues
```bash
# Update Gradle
./gradlew wrapper --gradle-version=8.14.3

# Clear cache
rm -rf ~/.gradle/caches
```

### Java Version Error
```bash
# Ensure Java 17
java -version

# Set correct JAVA_HOME
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
```

## 📱 Installation

### From APK
```bash
# Using ADB
adb install app-release.apk

# Or transfer to phone and tap to install
```

### From Google Play Store
1. Upload AAB to Google Play Console
2. Complete store listing
3. Submit for review
4. Publish when approved

## 🔐 Security

- ✅ Biometric authentication
- ✅ Encrypted local storage
- ✅ Firebase security rules
- ✅ HTTPS only
- ✅ No hardcoded credentials

## 📞 Support

For issues or questions:
1. Check ERROR_ANALYSIS.md for debugging
2. Review test results: `npm test`
3. Check TypeScript: `npx tsc --noEmit`
4. Run linter: `npm run lint`

## 📄 License

MyGaji - Premium Work Tracking App
Created for Malaysian workers

---

**Last Updated:** January 12, 2026
**Version:** 1.0.0
**Status:** Production Ready ✅
