# MyGaji App - Project TODO

## Phase 1: Core Setup & Branding
- [x] Generate custom app logo and update app.config.ts
- [x] Update theme colors (Deep Navy Blue #002366, Emerald Green #50C878)
- [x] Configure typography (Inter/Montserrat for English/Malay)
- [x] Setup multilingual i18n framework (6 languages)
- [x] Create splash screen with animated logo and flags

## Phase 2: UI Components & Navigation
- [x] Create ScreenContainer wrapper for all screens
- [x] Build tab bar navigation (Home, Attendance, Salary, Documents, Settings)
- [x] Design and implement high-end time picker (dial/AM-PM slider)
- [x] Create reusable card components for data display
- [x] Implement smooth page transitions (Slide/Fade)
- [x] Build button components with haptic feedback

## Phase 3: Home/Dashboard Screen
- [x] Display real-time earnings progress bar
- [x] Show daily summary (hours, OT multiplier, estimated earnings)
- [ ] Create weekly overview mini chart
- [x] Add quick entry button for fast time logging
- [ ] Display upcoming reminder notifications
- [ ] Implement pull-to-refresh functionality

## Phase 4: Dashboard, Reporting & Pay Slip
- [x] Build attendance history calendar view
- [x] Display daily details on calendar tap
- [x] Create monthly summary view
- [x] Design professional pay slip template
- [x] Implement pay slip generation (HTML/JSON/CSV)
- [x] Add single-click download functionality
- [x] Implement share via messaging
- [x] Build settings screen with language selection
- [x] Create hourly rate configuration
- [x] Implement data backup functionality

## Phase 5: Time Entry & Attendance (Completed in Phase 3)
- [x] Build time entry screen with high-end time picker
- [x] Implement work type selection (Normal day, Rest day, Public holiday)
- [x] Add break time deduction feature
- [ ] Create quick action buttons (8h, 10h, 12h presets)

## Phase 6: Salary Calculations (Malaysian Labor Law - Completed in Phase 3)
- [x] Implement base salary configuration (hourly/daily rate)
- [x] Build Malaysian Labor Law calculation engine:
  - [x] Normal hours (1.0x multiplier)
  - [x] Rest day OT (2.0x multiplier)
  - [x] Public holiday OT (3.0x multiplier)
- [x] Create salary breakdown screen with detailed calculations
- [x] Implement real-time earnings display
- [x] Add projected monthly earnings calculation
- [ ] Create month selector for viewing past salaries

## Phase 7: Pay Slip Generation (Completed in Phase 4)
- [x] Design professional pay slip template
- [x] Implement pay slip generation (HTML/JSON/CSV)
- [x] Auto-populate employee details and calculations
- [x] Add single-click download functionality
- [x] Implement share via messaging
- [ ] Add print option

## Phase 8: Document Vault
- [ ] Build document upload interface
- [ ] Implement photo capture from camera
- [ ] Add gallery selection for existing photos
- [ ] Create document type selector (Passport, Visa, Work Permit, etc.)
- [ ] Implement expiry date tracking
- [ ] Build document list view with thumbnails
- [ ] Create expiry reminder notifications (30 days before)
- [ ] Implement secure local storage for documents

## Phase 9: Settings & Localization
- [x] Build language selection screen (6 languages)
- [x] Implement real-time language switching
- [x] Create notification preferences screen (in settings)
- [x] Add notification time picker (in settings)
- [x] Build data backup screen (in settings)
- [ ] Implement data recovery via login
- [ ] Create About & Help section (removed per user preference)
- [x] Add app version display

## Phase 10: Database & Local Storage
- [x] Setup AsyncStorage for local data persistence
- [x] Create schema for time entries
- [x] Create schema for salary configurations
- [ ] Create schema for documents
- [ ] Create schema for user preferences
- [ ] Implement AsyncStorage encryption for sensitive data
- [ ] Build data migration utilities

## Phase 11: Cloud Sync & Authentication
- [ ] Setup Firebase integration
- [ ] Implement user authentication (email/phone)
- [ ] Build login/signup screens
- [ ] Implement auto-sync on internet connection
- [ ] Create conflict resolution logic (last-write-wins)
- [ ] Implement data recovery on login
- [ ] Add offline mode detection and handling

## Phase 12: Notifications & Reminders
- [x] Setup push notification framework (Expo Notifications)
- [x] Implement daily reminder for missing time entry
- [x] Create document expiry reminders (30 days before)
- [x] Add notification permission request flow
- [x] Build notification settings in preferences
- [x] Implement notification scheduling
- [x] Write unit tests for notification service

## Phase 13: Polish & Testing
- [x] Write unit tests for salary calculator
- [ ] Test all user flows end-to-end
- [ ] Verify offline functionality
- [ ] Test cloud sync on reconnection
- [ ] Validate salary calculations against Malaysian Labor Law
- [ ] Test multilingual UI rendering
- [ ] Verify haptic feedback on all interactions
- [ ] Test on iOS and Android devices
- [ ] Performance optimization (smooth 60 FPS)
- [ ] Accessibility testing (contrast, touch targets)
- [ ] Test data backup and recovery

## Phase 14: Deployment
- [ ] Create app store listings (iOS App Store, Google Play)
- [ ] Generate app signing certificates
- [ ] Build and sign APK/AAB for Android
- [ ] Build and sign IPA for iOS
- [ ] Submit to app stores
- [ ] Monitor for crashes and feedback

## Notes
- All calculations must strictly follow Malaysian Employment Act 1955
- Multilingual support must include proper RTL handling for Urdu
- App must work seamlessly offline with automatic cloud sync
- Professional UI must feel like first-party iOS app (follow Apple HIG)
- All animations should be smooth (250-300ms transitions)


## Phase 6: Advanced Features (New Requests)

### Edit Work Entry Modal
- [x] Create edit modal component for existing work entries
- [x] Allow editing date, time (start/end), hourly rate
- [x] Add delete entry functionality
- [x] Implement confirmation dialog for deletions
- [x] Update calculations when entry is modified

### Enhanced Time Entry Screen (Urdu Request)
- [x] Simplify time entry UI for easier interaction
- [x] Change from 24-hour to 12-hour AM/PM format
- [x] Add AM/PM toggle button
- [x] Add more vibrant colors to the interface
- [x] Add smooth animations to all interactions
- [x] Improve visual feedback for user actions

### Onboarding Tutorial
- [x] Create 3-4 slide onboarding screen
- [x] Explain how to add work entries
- [x] Explain how to view salary reports
- [x] Explain how to access settings
- [x] Add skip and next buttons
- [x] Show onboarding only on first app launch

### Dark/Light Mode
- [x] Create theme switcher in settings
- [x] Implement dark mode colors
- [x] Persist theme preference to AsyncStorage
- [ ] Apply theme to all screens
- [x] Add smooth transitions between themes
- [x] Update all colors for dark mode readability

### Push Notifications (Enhanced)
- [x] Integrate Expo Notifications properly
- [x] Request notification permissions on app start
- [x] Implement daily reminder scheduling
- [x] Add customizable reminder time in settings
- [x] Test notification delivery

### Data Export
- [ ] Add Google Drive integration
- [ ] Add Dropbox integration
- [x] Export work entries as CSV/JSON
- [x] Export pay slips as PDF
- [ ] Add cloud sync status indicator

### Currency Converter
- [x] Add home country currency selection
- [x] Integrate currency conversion API
- [x] Display salary in home currency
- [x] Show conversion rate on salary screen
- [x] Cache conversion rates locally

### News Tab
- [x] Create news tab in bottom navigation
- [x] Fetch Malaysian labor law updates
- [x] Display news articles with dates
- [x] Add links to official sources
- [x] Implement news caching
- [x] Add refresh functionality

### Testing
- [x] Write unit tests for advanced features (32 tests)
- [x] Test time conversion (12-hour to 24-hour)
- [x] Test currency conversion
- [x] Test work hours calculation
- [x] Test theme mode management
- [x] Test earnings calculation


## Phase 7: UI/UX Refinements & Document Vault

### Time Entry Consolidation
- [x] Remove duplicate time-entry.tsx screen
- [x] Keep only time-entry-enhanced.tsx as the main time entry
- [x] Update tab navigation to point to single time entry
- [x] Add hourly rate input directly in time entry screen
- [x] Make hourly rate persistent (save once, reuse)
- [x] Add edit rate button for future changes

### Time Entry Premium UI
- [x] Enhance visual design with better spacing
- [x] Add gradient backgrounds to time picker sections
- [x] Improve button styling with better contrast
- [x] Add smooth transitions between sections
- [x] Add helpful hints/tooltips for new users
- [x] Improve accessibility (larger touch targets)

### Attendance Calendar Enhancement
- [x] Display full month calendar professionally
- [x] Show work hours for each day on calendar
- [x] Add visual indicators for different work types (colors)
- [x] Add month navigation (previous/next)
- [x] Show monthly summary (total hours, earnings)
- [x] Tap day to see detailed breakdown

### Pay Slip Page Upgrade
- [x] Add PDF generation and download
- [x] Add WhatsApp sharing functionality
- [x] Add email sharing option
- [x] Improve pay slip template design
- [x] Add professional animations
- [x] Add print functionality
- [x] Show pay slip preview before download

### Document Vault (Secure Storage)
- [x] Create document vault screen
- [x] Implement photo capture from camera
- [x] Add gallery/file picker for existing photos
- [x] Support document types: Passport, Visa, Work Permit, etc.
- [x] Store documents with metadata (type, expiry date)
- [x] Display document thumbnails in grid
- [x] Add expiry date tracking
- [x] Create expiry reminder notifications (30 days before)
- [x] Implement secure local storage
- [x] Add document deletion with confirmation
- [x] Show expiry status (valid/expiring soon/expired)

### Document Vault UI
- [x] Professional document grid layout
- [x] Document type icons/badges
- [x] Expiry date display with color coding
- [x] Add document button
- [x] View/edit document details
- [x] Delete document functionality
- [x] Smooth animations for document actions

### Testing
- [x] Test time entry with hourly rate
- [x] Test attendance calendar display
- [x] Test pay slip generation
- [x] Test document upload/storage
- [x] Test expiry date reminders (23 tests passing)
- [x] Test all animations and transitions
