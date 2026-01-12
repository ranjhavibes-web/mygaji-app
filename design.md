# MyGaji Mobile App - Design Document

## Overview
MyGaji is a premium, ad-free mobile application designed for workers in Malaysia (foreign and local) to track work hours, overtime, and salary with 100% accuracy according to Malaysian Labor Law. The app features a corporate, trustworthy UI with smooth animations and comprehensive multilingual support.

---

## Screen List

### Core Screens
1. **Splash Screen** - Animated app logo with country flags (Malaysia, Pakistan, India, Bangladesh)
2. **Onboarding** - Welcome flow with language selection
3. **Home/Dashboard** - Real-time earnings display, quick entry, and daily summary
4. **Time Entry** - High-end time picker (dial/AM-PM slider) for logging work hours
5. **Attendance History** - Calendar view of logged hours and overtime
6. **Salary Breakdown** - Detailed salary calculation with Malaysian Labor Law logic
7. **Pay Slip Generator** - Professional PDF generation with single-click download
8. **Document Vault** - Secure storage for passport/visa photos with expiry reminders
9. **Settings** - Language selection, notification preferences, data backup/recovery
10. **Profile** - User information and account management

---

## Primary Content and Functionality

### Home/Dashboard Screen
- **Real-time Earnings Progress Bar**: Visual representation of current month's earnings
- **Quick Entry Button**: Fast access to log today's hours
- **Daily Summary Card**: Shows today's hours, overtime multiplier, and estimated earnings
- **Weekly Overview**: Mini chart showing hours logged for the past 7 days
- **Upcoming Reminders**: Next scheduled notification for missing time entry
- **Navigation**: Tab bar access to other key sections

### Time Entry Screen
- **High-End Time Picker**: Dial interface or AM-PM slider for precise time selection
- **Work Type Selection**: Normal day, Rest day, Public holiday (affects OT multiplier)
- **Hour Input**: Start time and end time with break deduction
- **Quick Actions**: Preset buttons (8 hours, 10 hours, 12 hours)
- **Confirmation**: Review and save entry with haptic feedback

### Attendance History Screen
- **Calendar View**: Visual calendar showing logged days
- **Daily Details**: Tap any day to see hours, OT multiplier, and calculated earnings
- **Monthly Summary**: Total hours, overtime hours, and earnings for the month
- **Export Option**: Download attendance report as PDF

### Salary Breakdown Screen
- **Base Salary Display**: User's configured hourly/daily rate
- **Calculation Breakdown**:
  - Normal hours (1.0x)
  - Rest day OT (2.0x)
  - Public holiday OT (3.0x)
- **Current Month Earnings**: Real-time calculation
- **Projected Monthly**: Based on current pace
- **Deductions Section**: Placeholder for future deductions (loans, advances)

### Pay Slip Generator
- **Professional Template**: Corporate-style pay slip with company branding
- **Auto-Populated Fields**:
  - Employee name, ID, date range
  - Hours worked by category
  - Calculated amounts
  - Net pay
- **Single-Click PDF Download**: Generate and save to device
- **Share Option**: Send via email or messaging apps

### Document Vault
- **Photo Upload**: Passport, visa, work permit, and other documents
- **Expiry Tracking**: Set expiry dates with automated reminders
- **Secure Storage**: Local encryption (AsyncStorage with encryption)
- **Notification Alerts**: Push notifications 30 days before expiry

### Settings Screen
- **Language Selection**: 6-language toggle (English, Malay, Urdu, Hindi, Bengali, Tamil)
- **Notification Preferences**: Enable/disable reminders, set time
- **Data Backup**: Manual backup and cloud sync status
- **Data Recovery**: Login-based recovery on new device
- **About & Help**: App version, support links

---

## Key User Flows

### Flow 1: Daily Time Entry
1. User opens app → Home screen displays
2. Taps "Quick Entry" or navigates to Time Entry
3. Selects work type (Normal/Rest day/Public holiday)
4. Uses time picker to set start and end times
5. Optionally deducts break time
6. Reviews summary and confirms
7. Entry saved with haptic feedback
8. Home screen updates with new earnings

### Flow 2: View Monthly Salary
1. User navigates to Salary Breakdown
2. Sees real-time calculation of current month earnings
3. Breakdown shows hours by category (normal, OT 2x, OT 3x)
4. Can view previous months via month selector
5. Taps "Generate Pay Slip" to create PDF

### Flow 3: Generate Pay Slip
1. User navigates to Pay Slip Generator
2. Selects month and year
3. Taps "Generate PDF"
4. Professional pay slip is created
5. User can download, share, or print

### Flow 4: Document Management
1. User navigates to Document Vault
2. Taps "Add Document"
3. Selects document type (Passport, Visa, etc.)
4. Uploads photo from camera or gallery
5. Sets expiry date
6. Document saved with reminder scheduled
7. Receives notification 30 days before expiry

### Flow 5: Language Change
1. User navigates to Settings
2. Taps Language Selection
3. Chooses from 6 languages
4. App immediately updates all UI text
5. Selection persists across sessions

---

## Color Palette

| Element | Color | Hex Code | Usage |
|---------|-------|----------|-------|
| Primary | Deep Navy Blue | #002366 | Buttons, headers, key UI elements |
| Secondary | Emerald Green | #50C878 | Success states, positive indicators |
| Background | White | #FFFFFF | Main screen background (light mode) |
| Background Dark | Charcoal | #1A1A1A | Dark mode background |
| Text Primary | Dark Gray | #1F1F1F | Main text |
| Text Secondary | Medium Gray | #666666 | Secondary text, labels |
| Success | Emerald Green | #50C878 | Confirmation, positive actions |
| Warning | Amber | #FFA500 | Caution, alerts |
| Error | Red | #E74C3C | Errors, deletions |
| Surface | Light Gray | #F5F5F5 | Cards, elevated surfaces |
| Border | Light Gray | #E0E0E0 | Dividers, borders |

---

## Typography

### Font Families
- **English/Malay**: Inter or Montserrat (system fallback to SF Pro Display on iOS)
- **Urdu**: Jameel Noori Nastaleeq or Noto Nastaleeq
- **Hindi/Bengali/Tamil**: Noto Sans (script-specific variants)

### Font Sizes & Weights
| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| Heading 1 | 32px | Bold (700) | Screen titles |
| Heading 2 | 24px | Semibold (600) | Section headers |
| Heading 3 | 18px | Semibold (600) | Card titles |
| Body | 16px | Regular (400) | Main content |
| Caption | 14px | Regular (400) | Secondary text |
| Small | 12px | Regular (400) | Labels, hints |

---

## Animations & Interactions

### Page Transitions
- **Slide**: New screens slide in from right (default)
- **Fade**: Modals and overlays fade in
- **Duration**: 250-300ms for smooth, responsive feel

### Button Feedback
- **Press State**: Scale to 0.97 with opacity 0.9
- **Haptic Feedback**: Light impact on tap
- **Ripple Effect**: Subtle ripple on Android

### Splash Screen Animation
- **Logo Animation**: Blinking/pulsing effect (2-3 seconds)
- **Flag Animation**: Sequential appearance of Malaysia, Pakistan, India, Bangladesh flags
- **Total Duration**: 3-5 seconds before transitioning to onboarding

### Micro-animations
- **Earning Progress Bar**: Smooth fill animation when amount updates
- **Number Counters**: Animated number transitions for salary displays
- **List Items**: Subtle fade-in when loading attendance history

---

## Offline & Sync Strategy

### Local Storage
- All time entries stored in SQLite (via AsyncStorage)
- Automatic sync to cloud when internet available
- Conflict resolution: Last-write-wins

### Cloud Sync
- Firebase integration for cross-device sync
- Auto-upload every 5 minutes when online
- Backup on user login

### Data Recovery
- User login restores all data from cloud
- Works on new device installation
- Preserves all historical entries

---

## Accessibility

- **Text Contrast**: All text meets WCAG AA standards (4.5:1 minimum)
- **Touch Targets**: Minimum 44x44pt for interactive elements
- **Haptic Feedback**: Provides non-visual feedback for actions
- **Multilingual Support**: Full RTL support for Urdu and Arabic-script languages
- **Font Scaling**: Respects system font size preferences

---

## Technical Considerations

- **Orientation**: Portrait mode only (9:16 aspect ratio)
- **One-Handed Usage**: All interactive elements within thumb reach
- **Safe Area**: Proper handling of notches and home indicators
- **Platform Parity**: Consistent experience on iOS and Android
- **Performance**: Smooth 60 FPS animations, fast load times
