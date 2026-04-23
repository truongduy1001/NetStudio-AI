import { useAppStore } from '../store';
import { translations } from '../locales';

export const useTranslation = () => {
  const { language } = useAppStore();
  const t = translations[language];
  return { t, language };
};
