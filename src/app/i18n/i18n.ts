import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { Content } from './types';

export type Lang = 'en' | 'ar' | 'ary';

export const LANGS: { id: Lang; label: string; dir: 'ltr' | 'rtl' }[] = [
  { id: 'en', label: 'English', dir: 'ltr' },
  { id: 'ar', label: 'العربية', dir: 'rtl' },
  { id: 'ary', label: 'الدارجة', dir: 'rtl' },
];

const LOADERS: Record<Lang, () => Promise<{ default: Content }>> = {
  en: () => import('./en'),
  ar: () => import('./ar'),
  ary: () => import('./ary'),
};

const KEY = 'language';
const known = (value: string | null | undefined) => LANGS.find((l) => l.id === value)?.id;

/** Holds the current language. Only that language's text is downloaded. */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly document = inject(DOCUMENT);
  private readonly state = signal<{ lang: Lang; content: Content } | null>(null);
  private wanted?: Lang;

  readonly lang = computed(() => this.state()!.lang);
  readonly t = computed(() => this.state()!.content);
  readonly rtl = computed(() => this.lang() !== 'en');

  /** A link can choose the language with ?lang=ar, then the last choice counts, then the browser. */
  init() {
    const fromLink = known(new URLSearchParams(location.search).get('lang'));
    return this.use(fromLink ?? this.saved() ?? this.fromBrowser(), !!fromLink);
  }

  async use(lang: Lang, remember = true) {
    this.wanted = lang;
    const content = (await LOADERS[lang]()).default;
    if (this.wanted !== lang) return;

    const root = this.document.documentElement;
    root.lang = lang;
    root.dir = LANGS.find((l) => l.id === lang)!.dir;
    this.state.set({ lang, content });

    if (remember) {
      try {
        localStorage.setItem(KEY, lang);
      } catch {
        // Private windows may refuse storage. The choice then lasts for this visit.
      }
    }
  }

  /** The local name of a device or a language. */
  name(value: string) {
    return this.t().names[value] ?? value;
  }

  names(values: string[]) {
    return values.map((v) => this.name(v)).join(this.t().comma);
  }

  private saved() {
    try {
      return known(localStorage.getItem(KEY));
    } catch {
      return undefined;
    }
  }

  private fromBrowser(): Lang {
    for (const tag of navigator.languages ?? []) {
      const match = known(tag.toLowerCase().split('-')[0]);
      if (match) return match;
    }
    return 'en';
  }
}
