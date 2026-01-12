import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: string;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

const CHAT_SESSIONS_KEY = 'mygaji_chat_sessions';
const CURRENT_SESSION_KEY = 'mygaji_current_session';

// Malaysian Labor Law Knowledge Base
const LABOR_LAW_KB = {
  visa_expiry: {
    question: 'My visa is expiring, what should I do?',
    answer: `According to Malaysian Immigration Law:
1. Notify your employer immediately
2. Your employer is required to apply for visa renewal at least 30 days before expiry
3. Do not work after visa expiry date
4. If employer refuses to renew, you have the right to lodge a complaint with the Ministry of Human Resources
5. Keep copies of all documents related to visa renewal`,
  },
  overtime_payment: {
    question: 'How is overtime calculated in Malaysia?',
    answer: `Under the Malaysian Employment Act 1955:
1. Normal working hours: 1.0x hourly rate
2. Rest day work: 2.0x hourly rate (double pay)
3. Public holiday work: 3.0x hourly rate (triple pay)
4. Overtime must be paid within 30 days
5. You have the right to refuse overtime if it exceeds 10 hours per day`,
  },
  minimum_wage: {
    question: 'What is the minimum wage in Malaysia?',
    answer: `As of 2024, the minimum wage in Malaysia is:
- Peninsular Malaysia: RM 1,500 per month
- Sabah & Sarawak: RM 1,400 per month
- This applies to all workers regardless of nationality
- Your employer must provide payslips showing deductions`,
  },
  contract_termination: {
    question: 'Can my employer terminate my contract without notice?',
    answer: `Under Malaysian Employment Act 1955:
1. Employer must provide written notice (at least 4 weeks)
2. Or pay compensation equal to 4 weeks salary
3. You have the right to appeal termination
4. Wrongful termination can be reported to the Ministry of Human Resources
5. Keep all employment documents for legal protection`,
  },
  work_permit: {
    question: 'What are my rights as a foreign worker?',
    answer: `As a foreign worker in Malaysia, you have the right to:
1. Safe working conditions
2. Fair wages (minimum wage applies)
3. Medical benefits (as per contract)
4. Rest days and public holidays
5. File complaints with the Ministry of Human Resources
6. Access to legal aid if needed`,
  },
  salary_deduction: {
    question: 'Can my employer deduct from my salary?',
    answer: `Under Malaysian law, employers can only deduct:
1. Income tax (mandatory)
2. Employees Provident Fund (EPF)
3. Socso contributions
4. Legitimate fines (must be in writing)
5. Loan repayments (with written agreement)
They CANNOT deduct for:
- Uniforms or tools
- Damage to company property
- Absence without permission
Report illegal deductions to the Ministry of Human Resources`,
  },
  workplace_safety: {
    question: 'What if my workplace is unsafe?',
    answer: `Your rights under the Occupational Safety and Health Act 1994:
1. Right to refuse unsafe work
2. Right to report unsafe conditions
3. Right to compensation for work-related injuries
4. Your employer must provide safety equipment
5. Report to the Department of Occupational Safety and Health (DOSH)
6. You cannot be punished for reporting safety issues`,
  },
};

type LanguageCode = 'en' | 'ms' | 'ur' | 'hi' | 'bn' | 'ta';

const LANGUAGE_TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    greeting: 'Hello! I am the MyGaji Legal Assistant. I can help you with questions about Malaysian labor laws and your worker rights.',
    ask_question: 'Please ask your question about labor rights or employment law.',
    not_found: 'I do not have specific information about that topic. Please contact the Ministry of Human Resources for detailed legal advice.',
  },
  ms: {
    greeting: 'Halo! Saya adalah Pembantu Undang-undang MyGaji. Saya boleh membantu anda dengan soalan tentang undang-undang buruh Malaysia.',
    ask_question: 'Sila tanya soalan anda tentang hak pekerja atau undang-undang pekerjaan.',
    not_found: 'Saya tidak mempunyai maklumat khusus tentang topik itu. Sila hubungi Kementerian Sumber Manusia untuk nasihat undang-undang terperinci.',
  },
  ur: {
    greeting: 'السلام علیکم! میں MyGaji قانونی معاون ہوں۔ میں آپ کو ملائیشیا کے مزدوری قوانین کے بارے میں سوالات میں مدد دے سکتا ہوں۔',
    ask_question: 'براہ کرم مزدوری کے حقوق یا روزگار کے قانون کے بارے میں اپنا سوال پوچھیں۔',
    not_found: 'میرے پاس اس موضوع کے بارے میں مخصوص معلومات نہیں ہے۔ تفصیلی قانونی مشورے کے لیے براہ کرم وزارت انسانی وسائل سے رابطہ کریں۔',
  },
  hi: {
    greeting: 'नमस्ते! मैं MyGaji कानूनी सहायक हूं। मैं आपको मलेशियाई श्रम कानूनों के बारे में सवालों में मदद कर सकता हूं।',
    ask_question: 'कृपया श्रमिक अधिकारों या रोजगार कानून के बारे में अपना सवाल पूछें।',
    not_found: 'मेरे पास उस विषय के बारे में विशिष्ट जानकारी नहीं है। विस्तृत कानूनी सलाह के लिए कृपया मानव संसाधन मंत्रालय से संपर्क करें।',
  },
  bn: {
    greeting: 'আস্সালামু আলাইকুম! আমি MyGaji আইনি সহায়ক। আমি আপনাকে মালয়েশিয়ার শ্রম আইন সম্পর্কে প্রশ্নে সাহায্য করতে পারি।',
    ask_question: 'অনুগ্রহ করে শ্রমিক অধিকার বা কর্মসংস্থান আইন সম্পর্কে আপনার প্রশ্ন জিজ্ঞাসা করুন।',
    not_found: 'আমার কাছে সেই বিষয় সম্পর্কে নির্দিষ্ট তথ্য নেই। বিস্তারিত আইনি পরামর্শের জন্য অনুগ্রহ করে মানব সম্পদ মন্ত্রণালয়ের সাথে যোগাযোগ করুন।',
  },
  ta: {
    greeting: 'வணக்கம்! நான் MyGaji சட்ட உதவியாளர். மலேசியாவின் தொழிலாளர் சட்டங்கள் பற்றிய கேள்விகளில் உதவ முடியும்.',
    ask_question: 'தொழிலாளர் உரிமைகள் அல்லது வேலை சட்டம் பற்றி உங்கள் கேள்வியைக் கேளுங்கள்.',
    not_found: 'அந்த விषயம் பற்றி எனக்கு குறிப்பிட்ட தகவல் இல்லை. விரிவான சட்ட ஆலோசனைக்கு மனித வளன் அமைச்சகத்தைத் தொடர்பு கொள்ளவும்.',
  },
};

/**
 * Create a new chat session
 */
export async function createChatSession(): Promise<ChatSession> {
  try {
    const session: ChatSession = {
      id: `session_${Date.now()}`,
      messages: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await AsyncStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(session));
    return session;
  } catch (error) {
    console.error('Failed to create chat session:', error);
    throw error;
  }
}

/**
 * Get current chat session
 */
export async function getCurrentSession(): Promise<ChatSession> {
  try {
    let session = await AsyncStorage.getItem(CURRENT_SESSION_KEY);

    if (!session) {
      return await createChatSession();
    }

    return JSON.parse(session);
  } catch (error) {
    console.error('Failed to get current session:', error);
    return await createChatSession();
  }
}

/**
 * Send message and get AI response
 */
export async function sendMessage(
  content: string,
  language: LanguageCode = 'en'
): Promise<ChatMessage> {
  try {
    const session = await getCurrentSession();

    // Add user message
    const userMessage: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
      language,
    };

    session.messages.push(userMessage);

    // Generate AI response
    const response = generateResponse(content, language);

    const assistantMessage: ChatMessage = {
      id: `msg_${Date.now() + 1}`,
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString(),
      language,
    };

    session.messages.push(assistantMessage);
    session.updatedAt = new Date().toISOString();

    await AsyncStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(session));

    return assistantMessage;
  } catch (error) {
    console.error('Failed to send message:', error);
    throw error;
  }
}

/**
 * Generate AI response based on user query
 */
function generateResponse(query: string, language: LanguageCode): string {
  const lowerQuery = query.toLowerCase();

  // Search knowledge base
  for (const [key, value] of Object.entries(LABOR_LAW_KB)) {
    if (
      lowerQuery.includes(key.replace('_', ' ')) ||
      lowerQuery.includes(value.question.toLowerCase())
    ) {
      return value.answer;
    }
  }

  // Default response
  const translations = LANGUAGE_TRANSLATIONS[language] || LANGUAGE_TRANSLATIONS.en;
  return translations.not_found;
}

/**
 * Get chat history
 */
export async function getChatHistory(): Promise<ChatMessage[]> {
  try {
    const session = await getCurrentSession();
    return session.messages;
  } catch (error) {
    console.error('Failed to get chat history:', error);
    return [];
  }
}

/**
 * Clear chat session
 */
export async function clearChatSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CURRENT_SESSION_KEY);
  } catch (error) {
    console.error('Failed to clear chat session:', error);
  }
}

/**
 * Get FAQ list
 */
export function getFAQList(): Array<{ question: string; answer: string }> {
  return Object.values(LABOR_LAW_KB);
}

/**
 * Get greeting message
 */
export function getGreeting(language: LanguageCode): string {
  const translations = LANGUAGE_TRANSLATIONS[language] || LANGUAGE_TRANSLATIONS.en;
  return translations.greeting;
}

/**
 * Get supported languages
 */
export function getSupportedLanguages(): Array<{ code: LanguageCode; name: string }> {
  return [
    { code: 'en', name: 'English' },
    { code: 'ms', name: 'Malay' },
    { code: 'ur', name: 'Urdu' },
    { code: 'hi', name: 'Hindi' },
    { code: 'bn', name: 'Bengali' },
    { code: 'ta', name: 'Tamil' },
  ];
}
