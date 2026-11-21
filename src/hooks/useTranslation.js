import { useRouter } from 'next/router';
import en from '@/data/translations/en';
import am from '@/data/translations/am';
import zh from '@/data/translations/zh';

const dictionaries = { en, am, zh };

const lookup = (dict, key) => key.split('.').reduce((obj, part) => obj?.[part], dict);

export default function useTranslation() {
  const { locale = 'en' } = useRouter();
  const dict = dictionaries[locale] || en;

  // t('hero.title1') → string, array or object from the active dictionary (falls back to English)
  const t = (key) => lookup(dict, key) ?? lookup(en, key) ?? key;

  // pick({ en, am, zh }) → localized value from data files
  const pick = (value) => value?.[locale] ?? value?.en ?? '';

  return { t, pick, locale };
}
