/**
 * MyGaji Internationalization (i18n) Module
 * Supports: English, Malay, Urdu, Hindi, Bengali, Tamil
 */

export type Language = 'en' | 'ms' | 'ur' | 'hi' | 'bn' | 'ta';

export type TranslationKey = keyof typeof translations.en;

export const LANGUAGES: Record<Language, string> = {
  en: 'English',
  ms: 'Bahasa Melayu',
  ur: 'اردو',
  hi: 'हिन्दी',
  bn: 'বাংলা',
  ta: 'தமிழ்',
};

export const translations = {
  en: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'Track Your Earnings with Precision',

    // Tab navigation
    tabHome: 'Home',
    tabAttendance: 'Attendance',
    tabSalary: 'Salary',
    tabDocuments: 'Documents',
    tabSettings: 'Settings',

    // Home screen
    homeWelcome: 'Welcome back',
    homeEarningsThisMonth: 'Earnings This Month',
    homeQuickEntry: 'Quick Entry',
    homeTodayHours: 'Today\'s Hours',
    homeOvertimeMultiplier: 'OT Multiplier',
    homeEstimatedEarnings: 'Estimated Earnings',
    homeWeeklyOverview: 'Weekly Overview',
    homeUpcomingReminder: 'Upcoming Reminder',
    homeNoEntryToday: 'No entry recorded today',

    // Time entry
    timeEntryTitle: 'Log Work Hours',
    timeEntryWorkType: 'Work Type',
    timeEntryNormalDay: 'Normal Day (1.0x)',
    timeEntryRestDay: 'Rest Day (2.0x OT)',
    timeEntryPublicHoliday: 'Public Holiday (3.0x OT)',
    timeEntryStartTime: 'Start Time',
    timeEntryEndTime: 'End Time',
    timeEntryBreakTime: 'Break Time (minutes)',
    timeEntryTotalHours: 'Total Hours',
    timeEntryConfirm: 'Confirm Entry',
    timeEntrySaved: 'Entry saved successfully',
    timeEntryError: 'Error saving entry',

    // Attendance
    attendanceTitle: 'Attendance History',
    attendanceCalendar: 'Calendar View',
    attendanceDailyDetails: 'Daily Details',
    attendanceMonthlySummary: 'Monthly Summary',
    attendanceTotalHours: 'Total Hours',
    attendanceOvertimeHours: 'Overtime Hours',
    attendanceExport: 'Export Report',

    // Salary
    salaryTitle: 'Salary Breakdown',
    salaryBaseSalary: 'Base Salary',
    salaryHourlyRate: 'Hourly Rate',
    salaryDailyRate: 'Daily Rate',
    salaryNormalHours: 'Normal Hours',
    salaryRestDayOT: 'Rest Day OT (2.0x)',
    salaryPublicHolidayOT: 'Public Holiday OT (3.0x)',
    salaryCurrentMonth: 'Current Month Earnings',
    salaryProjectedMonth: 'Projected Monthly',
    salaryGeneratePayslip: 'Generate Pay Slip',

    // Documents
    documentsTitle: 'Document Vault',
    documentsAddDocument: 'Add Document',
    documentsPassport: 'Passport',
    documentsVisa: 'Visa',
    documentsWorkPermit: 'Work Permit',
    documentsOther: 'Other',
    documentsExpiryDate: 'Expiry Date',
    documentsExpiresIn: 'Expires in',
    documentsExpired: 'Expired',
    documentsUpload: 'Upload Photo',
    documentsCamera: 'Take Photo',
    documentsGallery: 'Choose from Gallery',

    // Settings
    settingsTitle: 'Settings',
    settingsLanguage: 'Language',
    settingsNotifications: 'Notifications',
    settingsNotificationsEnabled: 'Enable Notifications',
    settingsNotificationTime: 'Reminder Time',
    settingsDataBackup: 'Data Backup',
    settingsBackupNow: 'Backup Now',
    settingsLastBackup: 'Last Backup',
    settingsDataRecovery: 'Data Recovery',
    settingsRecoverData: 'Recover Data',
    settingsAbout: 'About',
    settingsVersion: 'Version',
    settingsHelp: 'Help & Support',

    // Buttons and actions
    buttonSave: 'Save',
    buttonCancel: 'Cancel',
    buttonConfirm: 'Confirm',
    buttonDelete: 'Delete',
    buttonEdit: 'Edit',
    buttonDownload: 'Download',
    buttonShare: 'Share',
    buttonBack: 'Back',
    buttonNext: 'Next',
    buttonSkip: 'Skip',
    buttonDone: 'Done',

    // Messages
    messageSuccess: 'Success',
    messageError: 'Error',
    messageWarning: 'Warning',
    messageLoading: 'Loading...',
    messageNoData: 'No data available',
    messageConfirmDelete: 'Are you sure you want to delete this?',
    messageOfflineMode: 'You are offline. Changes will sync when online.',
    messageSyncing: 'Syncing data...',
    messageSyncComplete: 'Data synced successfully',

    // Onboarding
    onboardingWelcome: 'Welcome to MyGaji',
    onboardingSelectLanguage: 'Select Your Language',
    onboardingSetupProfile: 'Set Up Your Profile',
    onboardingEnterHourlyRate: 'Enter Your Hourly Rate',
    onboardingCurrency: 'Currency (RM)',
    onboardingGetStarted: 'Get Started',

    // Pay Slip
    payslipTitle: 'Pay Slip',
    payslipEmployeeName: 'Employee Name',
    payslipEmployeeID: 'Employee ID',
    payslipPeriod: 'Pay Period',
    payslipGrossPay: 'Gross Pay',
    payslipDeductions: 'Deductions',
    payslipNetPay: 'Net Pay',
    payslipGeneratedOn: 'Generated on',
  },

  ms: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'Jejak Pendapatan Anda dengan Tepat',

    // Tab navigation
    tabHome: 'Rumah',
    tabAttendance: 'Kehadiran',
    tabSalary: 'Gaji',
    tabDocuments: 'Dokumen',
    tabSettings: 'Tetapan',

    // Home screen
    homeWelcome: 'Selamat kembali',
    homeEarningsThisMonth: 'Pendapatan Bulan Ini',
    homeQuickEntry: 'Entri Cepat',
    homeTodayHours: 'Jam Hari Ini',
    homeOvertimeMultiplier: 'Pengganda OT',
    homeEstimatedEarnings: 'Anggaran Pendapatan',
    homeWeeklyOverview: 'Gambaran Mingguan',
    homeUpcomingReminder: 'Peringatan Akan Datang',
    homeNoEntryToday: 'Tiada entri direkod hari ini',

    // Time entry
    timeEntryTitle: 'Catat Jam Kerja',
    timeEntryWorkType: 'Jenis Kerja',
    timeEntryNormalDay: 'Hari Biasa (1.0x)',
    timeEntryRestDay: 'Hari Rehat (2.0x OT)',
    timeEntryPublicHoliday: 'Hari Cuti Umum (3.0x OT)',
    timeEntryStartTime: 'Waktu Mula',
    timeEntryEndTime: 'Waktu Tamat',
    timeEntryBreakTime: 'Waktu Istirahat (minit)',
    timeEntryTotalHours: 'Jumlah Jam',
    timeEntryConfirm: 'Sahkan Entri',
    timeEntrySaved: 'Entri disimpan dengan berjaya',
    timeEntryError: 'Ralat menyimpan entri',

    // Attendance
    attendanceTitle: 'Sejarah Kehadiran',
    attendanceCalendar: 'Pandangan Kalendar',
    attendanceDailyDetails: 'Butiran Harian',
    attendanceMonthlySummary: 'Ringkasan Bulanan',
    attendanceTotalHours: 'Jumlah Jam',
    attendanceOvertimeHours: 'Jam Lebih Masa',
    attendanceExport: 'Laporan Eksport',

    // Salary
    salaryTitle: 'Pecahan Gaji',
    salaryBaseSalary: 'Gaji Asas',
    salaryHourlyRate: 'Kadar Setiap Jam',
    salaryDailyRate: 'Kadar Harian',
    salaryNormalHours: 'Jam Biasa',
    salaryRestDayOT: 'OT Hari Rehat (2.0x)',
    salaryPublicHolidayOT: 'OT Hari Cuti Umum (3.0x)',
    salaryCurrentMonth: 'Pendapatan Bulan Ini',
    salaryProjectedMonth: 'Unjuran Bulanan',
    salaryGeneratePayslip: 'Jana Slip Gaji',

    // Documents
    documentsTitle: 'Peti Dokumen',
    documentsAddDocument: 'Tambah Dokumen',
    documentsPassport: 'Pasport',
    documentsVisa: 'Visa',
    documentsWorkPermit: 'Permit Kerja',
    documentsOther: 'Lain-lain',
    documentsExpiryDate: 'Tarikh Tamat',
    documentsExpiresIn: 'Tamat dalam',
    documentsExpired: 'Telah Tamat',
    documentsUpload: 'Muat Naik Foto',
    documentsCamera: 'Ambil Foto',
    documentsGallery: 'Pilih dari Galeri',

    // Settings
    settingsTitle: 'Tetapan',
    settingsLanguage: 'Bahasa',
    settingsNotifications: 'Pemberitahuan',
    settingsNotificationsEnabled: 'Dayakan Pemberitahuan',
    settingsNotificationTime: 'Waktu Peringatan',
    settingsDataBackup: 'Sandaran Data',
    settingsBackupNow: 'Sandaran Sekarang',
    settingsLastBackup: 'Sandaran Terakhir',
    settingsDataRecovery: 'Pemulihan Data',
    settingsRecoverData: 'Pulihkan Data',
    settingsAbout: 'Tentang',
    settingsVersion: 'Versi',
    settingsHelp: 'Bantuan & Sokongan',

    // Buttons and actions
    buttonSave: 'Simpan',
    buttonCancel: 'Batal',
    buttonConfirm: 'Sahkan',
    buttonDelete: 'Padam',
    buttonEdit: 'Edit',
    buttonDownload: 'Muat Turun',
    buttonShare: 'Kongsi',
    buttonBack: 'Kembali',
    buttonNext: 'Seterusnya',
    buttonSkip: 'Langkau',
    buttonDone: 'Selesai',

    // Messages
    messageSuccess: 'Berjaya',
    messageError: 'Ralat',
    messageWarning: 'Amaran',
    messageLoading: 'Memuatkan...',
    messageNoData: 'Tiada data tersedia',
    messageConfirmDelete: 'Adakah anda pasti ingin memadamkan ini?',
    messageOfflineMode: 'Anda berada di luar talian. Perubahan akan disegerakkan apabila dalam talian.',
    messageSyncing: 'Menyegerakkan data...',
    messageSyncComplete: 'Data disegerakkan dengan berjaya',

    // Onboarding
    onboardingWelcome: 'Selamat Datang ke MyGaji',
    onboardingSelectLanguage: 'Pilih Bahasa Anda',
    onboardingSetupProfile: 'Sediakan Profil Anda',
    onboardingEnterHourlyRate: 'Masukkan Kadar Setiap Jam Anda',
    onboardingCurrency: 'Mata Wang (RM)',
    onboardingGetStarted: 'Mulai',

    // Pay Slip
    payslipTitle: 'Slip Gaji',
    payslipEmployeeName: 'Nama Pekerja',
    payslipEmployeeID: 'ID Pekerja',
    payslipPeriod: 'Tempoh Gaji',
    payslipGrossPay: 'Gaji Kasar',
    payslipDeductions: 'Potongan',
    payslipNetPay: 'Gaji Bersih',
    payslipGeneratedOn: 'Dijana pada',
  },

  ur: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'اپنی کمائی کو درست طریقے سے ٹریک کریں',

    // Tab navigation
    tabHome: 'ہوم',
    tabAttendance: 'حاضری',
    tabSalary: 'تنخواہ',
    tabDocuments: 'دستاویزات',
    tabSettings: 'ترتیبات',

    // Home screen
    homeWelcome: 'خوش آمدید',
    homeEarningsThisMonth: 'اس ماہ کی کمائی',
    homeQuickEntry: 'فوری اندراج',
    homeTodayHours: 'آج کے گھنٹے',
    homeOvertimeMultiplier: 'اوور ٹائم ضارب',
    homeEstimatedEarnings: 'متوقع کمائی',
    homeWeeklyOverview: 'ہفتہ وار جائزہ',
    homeUpcomingReminder: 'آنے والی یادآوری',
    homeNoEntryToday: 'آج کوئی اندراج ریکارڈ نہیں',

    // Time entry
    timeEntryTitle: 'کام کے گھنٹے درج کریں',
    timeEntryWorkType: 'کام کی قسم',
    timeEntryNormalDay: 'عام دن (1.0x)',
    timeEntryRestDay: 'آرام کا دن (2.0x OT)',
    timeEntryPublicHoliday: 'سرکاری چھٹی (3.0x OT)',
    timeEntryStartTime: 'شروعات کا وقت',
    timeEntryEndTime: 'اختتام کا وقت',
    timeEntryBreakTime: 'وقفہ (منٹ)',
    timeEntryTotalHours: 'کل گھنٹے',
    timeEntryConfirm: 'اندراج کی تصدیق کریں',
    timeEntrySaved: 'اندراج کامیابی سے محفوظ ہوگیا',
    timeEntryError: 'اندراج محفوظ کرنے میں خرابی',

    // Attendance
    attendanceTitle: 'حاضری کی تاریخ',
    attendanceCalendar: 'کیلنڈر ویو',
    attendanceDailyDetails: 'روزانہ کی تفصیلات',
    attendanceMonthlySummary: 'ماہانہ خلاصہ',
    attendanceTotalHours: 'کل گھنٹے',
    attendanceOvertimeHours: 'اوور ٹائم گھنٹے',
    attendanceExport: 'رپورٹ برآمد کریں',

    // Salary
    salaryTitle: 'تنخواہ کی تفصیل',
    salaryBaseSalary: 'بنیادی تنخواہ',
    salaryHourlyRate: 'فی گھنٹہ شرح',
    salaryDailyRate: 'روزانہ کی شرح',
    salaryNormalHours: 'عام گھنٹے',
    salaryRestDayOT: 'آرام کے دن OT (2.0x)',
    salaryPublicHolidayOT: 'سرکاری چھٹی OT (3.0x)',
    salaryCurrentMonth: 'اس ماہ کی کمائی',
    salaryProjectedMonth: 'متوقع ماہانہ',
    salaryGeneratePayslip: 'تنخواہ کی پرچی بنائیں',

    // Documents
    documentsTitle: 'دستاویزات کا خزانہ',
    documentsAddDocument: 'دستاویز شامل کریں',
    documentsPassport: 'پاسپورٹ',
    documentsVisa: 'ویزا',
    documentsWorkPermit: 'کام کی اجازت',
    documentsOther: 'دیگر',
    documentsExpiryDate: 'ختم ہونے کی تاریخ',
    documentsExpiresIn: 'میں ختم ہوتا ہے',
    documentsExpired: 'ختم ہو گیا',
    documentsUpload: 'تصویر اپ لوڈ کریں',
    documentsCamera: 'تصویر لیں',
    documentsGallery: 'گیلری سے منتخب کریں',

    // Settings
    settingsTitle: 'ترتیبات',
    settingsLanguage: 'زبان',
    settingsNotifications: 'اطلاعات',
    settingsNotificationsEnabled: 'اطلاعات فعال کریں',
    settingsNotificationTime: 'یادآوری کا وقت',
    settingsDataBackup: 'ڈیٹا بیک اپ',
    settingsBackupNow: 'ابھی بیک اپ کریں',
    settingsLastBackup: 'آخری بیک اپ',
    settingsDataRecovery: 'ڈیٹا بحالی',
    settingsRecoverData: 'ڈیٹا بحال کریں',
    settingsAbout: 'کے بارے میں',
    settingsVersion: 'ورژن',
    settingsHelp: 'مدد اور معاونت',

    // Buttons and actions
    buttonSave: 'محفوظ کریں',
    buttonCancel: 'منسوخ کریں',
    buttonConfirm: 'تصدیق کریں',
    buttonDelete: 'حذف کریں',
    buttonEdit: 'ترمیم کریں',
    buttonDownload: 'ڈاؤن لوڈ کریں',
    buttonShare: 'شیئر کریں',
    buttonBack: 'واپس',
    buttonNext: 'اگلا',
    buttonSkip: 'چھوڑ دیں',
    buttonDone: 'مکمل',

    // Messages
    messageSuccess: 'کامیاب',
    messageError: 'خرابی',
    messageWarning: 'انتباہ',
    messageLoading: 'لوڈ ہو رہا ہے...',
    messageNoData: 'کوئی ڈیٹا دستیاب نہیں',
    messageConfirmDelete: 'کیا آپ یقینی ہیں کہ آپ یہ حذف کرنا چاہتے ہیں؟',
    messageOfflineMode: 'آپ آف لائن ہیں۔ تبدیلیاں آن لائن ہونے پر سنک ہوں گی۔',
    messageSyncing: 'ڈیٹا سنک ہو رہا ہے...',
    messageSyncComplete: 'ڈیٹا کامیابی سے سنک ہوگیا',

    // Onboarding
    onboardingWelcome: 'MyGaji میں خوش آمدید',
    onboardingSelectLanguage: 'اپنی زبان منتخب کریں',
    onboardingSetupProfile: 'اپنا پروفائل سیٹ اپ کریں',
    onboardingEnterHourlyRate: 'اپنی فی گھنٹہ شرح درج کریں',
    onboardingCurrency: 'کرنسی (RM)',
    onboardingGetStarted: 'شروع کریں',

    // Pay Slip
    payslipTitle: 'تنخواہ کی پرچی',
    payslipEmployeeName: 'ملازم کا نام',
    payslipEmployeeID: 'ملازم ID',
    payslipPeriod: 'تنخواہ کی مدت',
    payslipGrossPay: 'کل تنخواہ',
    payslipDeductions: 'کاٹ',
    payslipNetPay: 'خالص تنخواہ',
    payslipGeneratedOn: 'پر تیار کیا گیا',
  },

  hi: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'अपनी कमाई को सटीकता से ट्रैक करें',

    // Tab navigation
    tabHome: 'होम',
    tabAttendance: 'उपस्थिति',
    tabSalary: 'वेतन',
    tabDocuments: 'दस्तावेज़',
    tabSettings: 'सेटिंग्स',

    // Home screen
    homeWelcome: 'स्वागत है',
    homeEarningsThisMonth: 'इस महीने की कमाई',
    homeQuickEntry: 'त्वरित प्रविष्टि',
    homeTodayHours: 'आज के घंटे',
    homeOvertimeMultiplier: 'ओवरटाइम गुणक',
    homeEstimatedEarnings: 'अनुमानित कमाई',
    homeWeeklyOverview: 'साप्ताहिक अवलोकन',
    homeUpcomingReminder: 'आने वाली अनुस्मारक',
    homeNoEntryToday: 'आज कोई प्रविष्टि दर्ज नहीं',

    // Time entry
    timeEntryTitle: 'कार्य घंटे दर्ज करें',
    timeEntryWorkType: 'कार्य प्रकार',
    timeEntryNormalDay: 'सामान्य दिन (1.0x)',
    timeEntryRestDay: 'आराम का दिन (2.0x OT)',
    timeEntryPublicHoliday: 'सार्वजनिक छुट्टी (3.0x OT)',
    timeEntryStartTime: 'शुरुआत का समय',
    timeEntryEndTime: 'समाप्ति का समय',
    timeEntryBreakTime: 'ब्रेक समय (मिनट)',
    timeEntryTotalHours: 'कुल घंटे',
    timeEntryConfirm: 'प्रविष्टि की पुष्टि करें',
    timeEntrySaved: 'प्रविष्टि सफलतापूर्वक सहेजी गई',
    timeEntryError: 'प्रविष्टि सहेजने में त्रुटि',

    // Attendance
    attendanceTitle: 'उपस्थिति इतिहास',
    attendanceCalendar: 'कैलेंडर दृश्य',
    attendanceDailyDetails: 'दैनिक विवरण',
    attendanceMonthlySummary: 'मासिक सारांश',
    attendanceTotalHours: 'कुल घंटे',
    attendanceOvertimeHours: 'ओवरटाइम घंटे',
    attendanceExport: 'रिपोर्ट निर्यात करें',

    // Salary
    salaryTitle: 'वेतन विवरण',
    salaryBaseSalary: 'मूल वेतन',
    salaryHourlyRate: 'प्रति घंटा दर',
    salaryDailyRate: 'दैनिक दर',
    salaryNormalHours: 'सामान्य घंटे',
    salaryRestDayOT: 'आराम दिन OT (2.0x)',
    salaryPublicHolidayOT: 'सार्वजनिक छुट्टी OT (3.0x)',
    salaryCurrentMonth: 'इस महीने की कमाई',
    salaryProjectedMonth: 'अनुमानित मासिक',
    salaryGeneratePayslip: 'वेतन पर्ची बनाएं',

    // Documents
    documentsTitle: 'दस्तावेज़ तिजोरी',
    documentsAddDocument: 'दस्तावेज़ जोड़ें',
    documentsPassport: 'पासपोर्ट',
    documentsVisa: 'वीज़ा',
    documentsWorkPermit: 'कार्य अनुमति',
    documentsOther: 'अन्य',
    documentsExpiryDate: 'समाप्ति तिथि',
    documentsExpiresIn: 'में समाप्त होता है',
    documentsExpired: 'समाप्त हो गया',
    documentsUpload: 'फोटो अपलोड करें',
    documentsCamera: 'फोटो लें',
    documentsGallery: 'गैलरी से चुनें',

    // Settings
    settingsTitle: 'सेटिंग्स',
    settingsLanguage: 'भाषा',
    settingsNotifications: 'सूचनाएं',
    settingsNotificationsEnabled: 'सूचनाएं सक्षम करें',
    settingsNotificationTime: 'अनुस्मारक समय',
    settingsDataBackup: 'डेटा बैकअप',
    settingsBackupNow: 'अभी बैकअप करें',
    settingsLastBackup: 'अंतिम बैकअप',
    settingsDataRecovery: 'डेटा पुनर्प्राप्ति',
    settingsRecoverData: 'डेटा पुनः प्राप्त करें',
    settingsAbout: 'के बारे में',
    settingsVersion: 'संस्करण',
    settingsHelp: 'मदद और समर्थन',

    // Buttons and actions
    buttonSave: 'सहेजें',
    buttonCancel: 'रद्द करें',
    buttonConfirm: 'पुष्टि करें',
    buttonDelete: 'हटाएं',
    buttonEdit: 'संपादित करें',
    buttonDownload: 'डाउनलोड करें',
    buttonShare: 'साझा करें',
    buttonBack: 'पीछे',
    buttonNext: 'अगला',
    buttonSkip: 'छोड़ें',
    buttonDone: 'पूर्ण',

    // Messages
    messageSuccess: 'सफल',
    messageError: 'त्रुटि',
    messageWarning: 'चेतावनी',
    messageLoading: 'लोड हो रहा है...',
    messageNoData: 'कोई डेटा उपलब्ध नहीं',
    messageConfirmDelete: 'क्या आप निश्चित हैं कि आप इसे हटाना चाहते हैं?',
    messageOfflineMode: 'आप ऑफलाइन हैं। ऑनलाइन होने पर परिवर्तन सिंक होंगे।',
    messageSyncing: 'डेटा सिंक हो रहा है...',
    messageSyncComplete: 'डेटा सफलतापूर्वक सिंक हो गया',

    // Onboarding
    onboardingWelcome: 'MyGaji में स्वागत है',
    onboardingSelectLanguage: 'अपनी भाषा चुनें',
    onboardingSetupProfile: 'अपनी प्रोफ़ाइल सेट करें',
    onboardingEnterHourlyRate: 'अपनी प्रति घंटा दर दर्ज करें',
    onboardingCurrency: 'मुद्रा (RM)',
    onboardingGetStarted: 'शुरू करें',

    // Pay Slip
    payslipTitle: 'वेतन पर्ची',
    payslipEmployeeName: 'कर्मचारी का नाम',
    payslipEmployeeID: 'कर्मचारी ID',
    payslipPeriod: 'वेतन अवधि',
    payslipGrossPay: 'सकल वेतन',
    payslipDeductions: 'कटौती',
    payslipNetPay: 'शुद्ध वेतन',
    payslipGeneratedOn: 'पर उत्पन्न',
  },

  bn: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'আপনার আয় সঠিকভাবে ট্র্যাক করুন',

    // Tab navigation
    tabHome: 'হোম',
    tabAttendance: 'উপস্থিতি',
    tabSalary: 'বেতন',
    tabDocuments: 'নথিপত্র',
    tabSettings: 'সেটিংস',

    // Home screen
    homeWelcome: 'স্বাগতম',
    homeEarningsThisMonth: 'এই মাসের আয়',
    homeQuickEntry: 'দ্রুত এন্ট্রি',
    homeTodayHours: 'আজকের ঘণ্টা',
    homeOvertimeMultiplier: 'ওভারটাইম গুণক',
    homeEstimatedEarnings: 'অনুমানিত আয়',
    homeWeeklyOverview: 'সাপ্তাহিক পর্যালোচনা',
    homeUpcomingReminder: 'আসন্ন অনুস্মারক',
    homeNoEntryToday: 'আজ কোনো এন্ট্রি রেকর্ড করা হয়নি',

    // Time entry
    timeEntryTitle: 'কাজের ঘণ্টা লগ করুন',
    timeEntryWorkType: 'কাজের ধরন',
    timeEntryNormalDay: 'সাধারণ দিন (1.0x)',
    timeEntryRestDay: 'বিশ্রামের দিন (2.0x OT)',
    timeEntryPublicHoliday: 'সরকারি ছুটি (3.0x OT)',
    timeEntryStartTime: 'শুরুর সময়',
    timeEntryEndTime: 'শেষের সময়',
    timeEntryBreakTime: 'বিরতির সময় (মিনিট)',
    timeEntryTotalHours: 'মোট ঘণ্টা',
    timeEntryConfirm: 'এন্ট্রি নিশ্চিত করুন',
    timeEntrySaved: 'এন্ট্রি সফলভাবে সংরক্ষিত হয়েছে',
    timeEntryError: 'এন্ট্রি সংরক্ষণে ত্রুটি',

    // Attendance
    attendanceTitle: 'উপস্থিতি ইতিহাস',
    attendanceCalendar: 'ক্যালেন্ডার ভিউ',
    attendanceDailyDetails: 'দৈনিক বিবরণ',
    attendanceMonthlySummary: 'মাসিক সারসংক্ষেপ',
    attendanceTotalHours: 'মোট ঘণ্টা',
    attendanceOvertimeHours: 'ওভারটাইম ঘণ্টা',
    attendanceExport: 'রিপোর্ট রপ্তানি করুন',

    // Salary
    salaryTitle: 'বেতন বিবরণ',
    salaryBaseSalary: 'মূল বেতন',
    salaryHourlyRate: 'প্রতি ঘণ্টা হার',
    salaryDailyRate: 'দৈনিক হার',
    salaryNormalHours: 'সাধারণ ঘণ্টা',
    salaryRestDayOT: 'বিশ্রামের দিন OT (2.0x)',
    salaryPublicHolidayOT: 'সরকারি ছুটি OT (3.0x)',
    salaryCurrentMonth: 'এই মাসের আয়',
    salaryProjectedMonth: 'অনুমানিত মাসিক',
    salaryGeneratePayslip: 'বেতন পত্র তৈরি করুন',

    // Documents
    documentsTitle: 'নথিপত্র ভল্ট',
    documentsAddDocument: 'নথিপত্র যোগ করুন',
    documentsPassport: 'পাসপোর্ট',
    documentsVisa: 'ভিসা',
    documentsWorkPermit: 'কর্ম অনুমতি',
    documentsOther: 'অন্যান্য',
    documentsExpiryDate: 'মেয়াদ শেষের তারিখ',
    documentsExpiresIn: 'মেয়াদ শেষ হয়',
    documentsExpired: 'মেয়াদ শেষ হয়েছে',
    documentsUpload: 'ছবি আপলোড করুন',
    documentsCamera: 'ছবি তুলুন',
    documentsGallery: 'গ্যালারি থেকে নির্বাচন করুন',

    // Settings
    settingsTitle: 'সেটিংস',
    settingsLanguage: 'ভাষা',
    settingsNotifications: 'বিজ্ঞপ্তি',
    settingsNotificationsEnabled: 'বিজ্ঞপ্তি সক্ষম করুন',
    settingsNotificationTime: 'অনুস্মারক সময়',
    settingsDataBackup: 'ডেটা ব্যাকআপ',
    settingsBackupNow: 'এখনই ব্যাকআপ করুন',
    settingsLastBackup: 'শেষ ব্যাকআপ',
    settingsDataRecovery: 'ডেটা পুনরুদ্ধার',
    settingsRecoverData: 'ডেটা পুনরুদ্ধার করুন',
    settingsAbout: 'সম্পর্কে',
    settingsVersion: 'সংস্করণ',
    settingsHelp: 'সাহায্য এবং সহায়তা',

    // Buttons and actions
    buttonSave: 'সংরক্ষণ করুন',
    buttonCancel: 'বাতিল করুন',
    buttonConfirm: 'নিশ্চিত করুন',
    buttonDelete: 'মুছুন',
    buttonEdit: 'সম্পাদনা করুন',
    buttonDownload: 'ডাউনলোড করুন',
    buttonShare: 'শেয়ার করুন',
    buttonBack: 'ফিরে যান',
    buttonNext: 'পরবর্তী',
    buttonSkip: 'এড়িয়ে যান',
    buttonDone: 'সম্পন্ন',

    // Messages
    messageSuccess: 'সফল',
    messageError: 'ত্রুটি',
    messageWarning: 'সতর্কতা',
    messageLoading: 'লোড হচ্ছে...',
    messageNoData: 'কোনো ডেটা উপলব্ধ নেই',
    messageConfirmDelete: 'আপনি কি নিশ্চিত যে আপনি এটি মুছতে চান?',
    messageOfflineMode: 'আপনি অফলাইন আছেন। পরিবর্তনগুলি অনলাইনে থাকলে সিঙ্ক হবে।',
    messageSyncing: 'ডেটা সিঙ্ক হচ্ছে...',
    messageSyncComplete: 'ডেটা সফলভাবে সিঙ্ক হয়েছে',

    // Onboarding
    onboardingWelcome: 'MyGaji তে স্বাগতম',
    onboardingSelectLanguage: 'আপনার ভাষা নির্বাচন করুন',
    onboardingSetupProfile: 'আপনার প্রোফাইল সেট আপ করুন',
    onboardingEnterHourlyRate: 'আপনার প্রতি ঘণ্টা হার প্রবেश করুন',
    onboardingCurrency: 'মুদ্রা (RM)',
    onboardingGetStarted: 'শুরু করুন',

    // Pay Slip
    payslipTitle: 'বেতন পত্র',
    payslipEmployeeName: 'কর্মচারীর নাম',
    payslipEmployeeID: 'কর্মচারী ID',
    payslipPeriod: 'বেতন সময়কাল',
    payslipGrossPay: 'মোট বেতন',
    payslipDeductions: 'কাটছাঁট',
    payslipNetPay: 'নিট বেতন',
    payslipGeneratedOn: 'তৈরি করা হয়েছে',
  },

  ta: {
    // App name and general
    appName: 'MyGaji',
    appTagline: 'உங்கள் வருவாயை துல்லியமாக ট்র்যாக் செய்யுங்கள்',

    // Tab navigation
    tabHome: 'முகப்பு',
    tabAttendance: 'வருகை',
    tabSalary: 'சம்பளம்',
    tabDocuments: 'ஆவணங்கள்',
    tabSettings: 'அமைப்புகள்',

    // Home screen
    homeWelcome: 'வரவேற்கிறோம்',
    homeEarningsThisMonth: 'இந்த மாதத்தின் வருவாய்',
    homeQuickEntry: 'விரைவு நுழைவு',
    homeTodayHours: 'இன்றைய மணிநேரம்',
    homeOvertimeMultiplier: 'கூடுதல் நேர பெருக்கி',
    homeEstimatedEarnings: 'மதிப்பிடப்பட்ட வருவாய்',
    homeWeeklyOverview: 'வாராந்திர மதிப்பாய்வு',
    homeUpcomingReminder: 'வரவிருக்கும் நினைவூட்டல்',
    homeNoEntryToday: 'இன்று பதிவு செய்யப்பட்ட உள்ளீடு இல்லை',

    // Time entry
    timeEntryTitle: 'வேலை மணிநேரம் பதிவு செய்யுங்கள்',
    timeEntryWorkType: 'வேலையின் வகை',
    timeEntryNormalDay: 'சாதாரண நாள் (1.0x)',
    timeEntryRestDay: 'ஓய்வு நாள் (2.0x OT)',
    timeEntryPublicHoliday: 'பொது விடுமுறை (3.0x OT)',
    timeEntryStartTime: 'தொடக்க நேரம்',
    timeEntryEndTime: 'முடிவு நேரம்',
    timeEntryBreakTime: 'இடைவேளை (நிமிடங்கள்)',
    timeEntryTotalHours: 'மொத்த மணிநேரம்',
    timeEntryConfirm: 'உள்ளீடு உறுதிப்படுத்தவும்',
    timeEntrySaved: 'உள்ளீடு வெற்றிகரமாக சேமிக்கப்பட்டது',
    timeEntryError: 'உள்ளீடு சேமிப்பில் பிழை',

    // Attendance
    attendanceTitle: 'வருகை வரலாறு',
    attendanceCalendar: 'நாட்காட்டி காட்சி',
    attendanceDailyDetails: 'தினசரி விவரங்கள்',
    attendanceMonthlySummary: 'மাসிக சுருக்கம்',
    attendanceTotalHours: 'மொத்த மணிநேரம்',
    attendanceOvertimeHours: 'கூடுதல் நேர மணிநேரம்',
    attendanceExport: 'அறிக்கை ஏற்றுமதி',

    // Salary
    salaryTitle: 'சம்பள விவரம்',
    salaryBaseSalary: 'அடிப்படை சம்பளம்',
    salaryHourlyRate: 'மணிநேர விகிதம்',
    salaryDailyRate: 'தினசரி விகிதம்',
    salaryNormalHours: 'சாதாரண மணிநேரம்',
    salaryRestDayOT: 'ஓய்வு நாள் OT (2.0x)',
    salaryPublicHolidayOT: 'பொது விடுமுறை OT (3.0x)',
    salaryCurrentMonth: 'இந்த மாதத்தின் வருவாய்',
    salaryProjectedMonth: 'மதிப்பிடப்பட்ட மাসிக',
    salaryGeneratePayslip: 'சம்பள பத்திரம் உருவாக்கவும்',

    // Documents
    documentsTitle: 'ஆவணங்கள் பெட்டகம்',
    documentsAddDocument: 'ஆவணம் சேர்க்கவும்',
    documentsPassport: 'கடவுச்சீட்டு',
    documentsVisa: 'விசா',
    documentsWorkPermit: 'வேலை அனுமதி',
    documentsOther: 'பிற',
    documentsExpiryDate: 'காலாவதி தேதி',
    documentsExpiresIn: 'இல் காலாவதியாகும்',
    documentsExpired: 'காலாவதியாகிவிட்டது',
    documentsUpload: 'புகைப்படம் பதிவேற்றவும்',
    documentsCamera: 'புகைப்படம் எடுக்கவும்',
    documentsGallery: 'கேலரியிலிருந்து தேர்ந்தெடுக்கவும்',

    // Settings
    settingsTitle: 'அமைப்புகள்',
    settingsLanguage: 'மொழி',
    settingsNotifications: 'அறிவிப்புகள்',
    settingsNotificationsEnabled: 'அறிவிப்புகளை இயக்கவும்',
    settingsNotificationTime: 'நினைவூட்டல் நேரம்',
    settingsDataBackup: 'தரவு காப்பு',
    settingsBackupNow: 'இப்போது காப்பு செய்யவும்',
    settingsLastBackup: 'கடைசி காப்பு',
    settingsDataRecovery: 'தரவு পুনরুদ்ধার',
    settingsRecoverData: 'தரவு পুনরুদ্ধার செய்யவும்',
    settingsAbout: 'பற்றி',
    settingsVersion: 'பதிப்பு',
    settingsHelp: 'உதவி மற்றும் ஆதரவு',

    // Buttons and actions
    buttonSave: 'சேமிக்கவும்',
    buttonCancel: 'ரத்து செய்யவும்',
    buttonConfirm: 'உறுதிப்படுத்தவும்',
    buttonDelete: 'நீக்கவும்',
    buttonEdit: 'திருத்தவும்',
    buttonDownload: 'பதிவிறக்கவும்',
    buttonShare: 'பகிர்ந்து கொள்ளவும்',
    buttonBack: 'திரும்பவும்',
    buttonNext: 'அடுத்து',
    buttonSkip: 'தவிர்க்கவும்',
    buttonDone: 'முடிந்தது',

    // Messages
    messageSuccess: 'வெற்றி',
    messageError: 'பிழை',
    messageWarning: 'எச்சரிக்கை',
    messageLoading: 'ஏற்றுகிறது...',
    messageNoData: 'தரவு கிடைக்கவில்லை',
    messageConfirmDelete: 'இதை நீக்க விரும்புகிறீர்களா?',
    messageOfflineMode: 'நீங்கள் ஆஃப்லைனில் உள்ளீர்கள். ஆன்லைனில் இருக்கும்போது மாற்றங்கள் ஒத்திசைக்கப்படும்.',
    messageSyncing: 'தரவு ஒத்திசைக்கப்படுகிறது...',
    messageSyncComplete: 'தரவு வெற்றிகரமாக ஒத்திசைக்கப்பட்டது',

    // Onboarding
    onboardingWelcome: 'MyGaji க்கு வரவேற்கிறோம்',
    onboardingSelectLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    onboardingSetupProfile: 'உங்கள் சுயவிவரத்தை அமைக்கவும்',
    onboardingEnterHourlyRate: 'உங்கள் மணிநேர விகிதத்தை உள்ளிடவும்',
    onboardingCurrency: 'நாணயம் (RM)',
    onboardingGetStarted: 'தொடங்கவும்',

    // Pay Slip
    payslipTitle: 'சம்பள பத்திரம்',
    payslipEmployeeName: 'பணியாளரின் பெயர்',
    payslipEmployeeID: 'பணியாளர் ID',
    payslipPeriod: 'சம்பள காலம்',
    payslipGrossPay: 'மொத்த சம்பளம்',
    payslipDeductions: 'விலக்குகள்',
    payslipNetPay: 'நிகர சம்பளம்',
    payslipGeneratedOn: 'உருவாக்கப்பட்டது',
  },
};

/**
 * Get translation for a key in the specified language
 */
export function t(language: Language, key: TranslationKey): string {
  return translations[language][key] || translations.en[key] || key;
}

/**
 * Hook to use translations in React components
 */
export function useTranslation(language: Language) {
  return {
    t: (key: TranslationKey) => t(language, key),
    language,
  };
}
