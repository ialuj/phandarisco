import { Injectable, computed, effect, signal } from '@angular/core';
import { SupportedLang, TRANSLATIONS } from '../i18n/translations';

const STORAGE_KEY = 'phanda_risco_lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<SupportedLang>(this.detectInitialLang());
  readonly t = computed(() => TRANSLATIONS[this.lang()]);

  constructor() {
    effect(() => {
      const current = this.lang();
      if (typeof document !== 'undefined') {
        document.documentElement.lang = current === 'pt' ? 'pt-MZ' : 'en';
        document.title = TRANSLATIONS[current].metaTitle;
      }
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch {
        // Ignora caso o navegador bloqueie localStorage em modo privado
      }
    });
  }

  setLang(lang: SupportedLang): void {
    this.lang.set(lang);
  }

  private detectInitialLang(): SupportedLang {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') return saved;
    } catch {
      // Ignora erro de acesso ao storage
    }

    if (typeof navigator !== 'undefined' && navigator.language) {
      return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt';
    }
    return 'pt';
  }
}
