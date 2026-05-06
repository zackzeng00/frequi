import { createI18n } from 'vue-i18n';

import en from '@/locales/en.json';
import zhCN from '@/locales/zh-CN.json';

export const SUPPORTED_LOCALES = ['en', 'zh-CN'] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const STORAGE_KEY = 'ftUiLanguage';

function detectInitialLocale(): SupportedLocale {
  // 1. Pinia-persisted ftUISettings (preferred — survives reloads)
  try {
    const persisted = localStorage.getItem('ftUISettings');
    if (persisted) {
      const parsed = JSON.parse(persisted);
      if (parsed?.language && SUPPORTED_LOCALES.includes(parsed.language)) {
        return parsed.language;
      }
    }
  } catch {
    // ignore parse errors
  }

  // 2. Standalone language key (legacy / first-load before settings store hydrates)
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED_LOCALES.includes(stored as SupportedLocale)) {
    return stored as SupportedLocale;
  }

  // 3. Browser default
  const nav = navigator.language;
  if (nav.toLowerCase().startsWith('zh')) {
    return 'zh-CN';
  }

  return 'en';
}

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: detectInitialLocale(),
  fallbackLocale: 'en',
  messages: {
    en,
    'zh-CN': zhCN,
  },
});

export function setLocale(locale: SupportedLocale) {
  i18n.global.locale.value = locale;
  localStorage.setItem(STORAGE_KEY, locale);
  document.documentElement.lang = locale;
}
