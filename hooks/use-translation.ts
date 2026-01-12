import { useLanguage } from '@/lib/language-provider';
import { t, TranslationKey } from '@/lib/i18n';

/**
 * Hook to use translations in React components
 * Returns a function to translate keys based on the current language
 */
export function useTranslation() {
  const { language } = useLanguage();

  return {
    t: (key: TranslationKey) => t(language, key),
    language,
  };
}
