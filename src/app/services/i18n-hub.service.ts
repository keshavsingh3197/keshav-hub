import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { catchError, of } from 'rxjs';
import enBundle from '../../assets/i18n/en.json';
import hiBundle from '../../assets/i18n/hi.json';

export type HubLocale = 'en' | 'hi';

type JsonRecord = Record<string, unknown>;

/** Shared language cookie read and written by every keshavsingh.in app. */
export const LANG_COOKIE = 'ks_lang';
/** Legacy per-site key from before the shared cookie existed; still read and kept in sync. */
export const LEGACY_STORAGE_KEY = 'ks_hub_lang';
/** Used when neither the visitor nor the browser names a supported language. */
export const SITE_DEFAULT_LOCALE: HubLocale = 'en';
const REMOTE_I18N_BASE = 'https://id.keshavsingh.in/api/i18n';
const COOKIE_MAX_AGE = 31536000;

export function isHubLocale(value: unknown): value is HubLocale {
  return value === 'hi' || value === 'en';
}

/** Inputs for {@link resolveInitialLocale}; all optional so the server and tests pass what they have. */
export interface LocaleSignals {
  /** Admin policy that pins the language for everyone (the hub has none today). */
  policy?: { forceLocale?: boolean; locale?: string | null } | null;
  /** Value of the shared `ks_lang` cookie. */
  cookie?: string | null;
  /** Value of the legacy localStorage key. */
  legacy?: string | null;
  /** `navigator.languages` (or `[navigator.language]`). */
  languages?: readonly string[] | null;
  /** The site's configured default. */
  siteDefault?: string | null;
}

/**
 * Picks the starting language: admin-forced policy, then the visitor's explicit choice (shared cookie,
 * then legacy storage), then the browser/OS language list, then the site default, then English.
 * Anything that is not exactly `hi` or `en` is ignored.
 */
export function resolveInitialLocale(s: LocaleSignals): HubLocale {
  if (s.policy?.forceLocale && isHubLocale(s.policy.locale)) return s.policy.locale;
  if (isHubLocale(s.cookie)) return s.cookie;
  if (isHubLocale(s.legacy)) return s.legacy;
  const fromBrowser = localeFromLanguages(s.languages);
  if (fromBrowser) return fromBrowser;
  if (isHubLocale(s.siteDefault)) return s.siteDefault;
  return 'en';
}

/** First tag whose base language is `hi` or `en`, e.g. `['fr-FR', 'hi-IN', 'en']` gives `hi`. */
export function localeFromLanguages(languages: readonly string[] | null | undefined): HubLocale | null {
  for (const tag of languages ?? []) {
    if (typeof tag !== 'string') continue;
    const base = tag.trim().toLowerCase().split(/[-_]/)[0];
    if (isHubLocale(base)) return base;
  }
  return null;
}

export function readCookie(cookieHeader: string, name: string): string | null {
  for (const part of cookieHeader.split(';')) {
    const eq = part.indexOf('=');
    if (eq < 0) continue;
    if (part.slice(0, eq).trim() === name) {
      try {
        return decodeURIComponent(part.slice(eq + 1).trim());
      } catch {
        return null;
      }
    }
  }
  return null;
}

/** `document.cookie` string for the shared language cookie; Domain only on keshavsingh.in hosts. */
export function buildLangCookie(locale: HubLocale, hostname: string, https: boolean): string {
  const host = hostname.toLowerCase();
  const shared = host === 'keshavsingh.in' || host.endsWith('.keshavsingh.in');
  return [
    `${LANG_COOKIE}=${locale}`,
    'path=/',
    `max-age=${COOKIE_MAX_AGE}`,
    'SameSite=Lax',
    ...(https ? ['Secure'] : []),
    ...(shared ? ['Domain=.keshavsingh.in'] : []),
  ].join('; ');
}

@Injectable({ providedIn: 'root' })
export class I18nHubService {
  private readonly http = inject(HttpClient);
  private readonly doc = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  /**
   * Prerendered HTML is always English (the server has no visitor). In the browser the constructor
   * re-resolves before the app's first render, so hydration patches the page into the right language.
   */
  readonly locale = signal<HubLocale>('en');
  private readonly remoteOverrides = signal<Partial<Record<HubLocale, Record<string, string>>>>({});

  readonly isHindi = computed(() => this.locale() === 'hi');
  /** BCP 47 tag for `Intl` / `toLocaleString`. */
  readonly intlLocale = computed(() => (this.locale() === 'hi' ? 'hi-IN' : 'en-IN'));

  constructor() {
    if (!this.isBrowser) return;
    const cookie = this.safeReadCookie();
    const legacy = this.safeReadStorage();
    const initial = resolveInitialLocale({
      cookie,
      legacy,
      languages: this.browserLanguages(),
      siteDefault: SITE_DEFAULT_LOCALE,
    });
    // Carry a legacy-only choice into the shared cookie so other keshavsingh.in apps see it.
    if (!isHubLocale(cookie) && isHubLocale(legacy)) this.writeCookie(legacy);
    this.applyLocale(initial);
  }

  /** Explicit visitor choice: remembered across every keshavsingh.in app. */
  setLocale(next: HubLocale): void {
    if (!isHubLocale(next)) return;
    if (this.isBrowser) {
      this.writeCookie(next);
      try {
        localStorage.setItem(LEGACY_STORAGE_KEY, next);
      } catch {
        // Storage blocked (private mode): the cookie still carries the choice.
      }
    }
    this.applyLocale(next);
  }

  toggleLocale(): void {
    this.setLocale(this.locale() === 'en' ? 'hi' : 'en');
  }

  /**
   * Resolves a dotted key (e.g. `hero.title`): admin runtime override, then the active bundle,
   * then English, then `fallback`, then the key itself.
   */
  t(key: string, fallback?: string): string {
    const active = this.locale();
    const override = this.remoteOverrides()[active]?.[key];
    if (override) return override;

    const fromActive = lookupDotted(active === 'hi' ? (hiBundle as JsonRecord) : (enBundle as JsonRecord), key);
    if (fromActive) return fromActive;

    const fromEn = lookupDotted(enBundle as JsonRecord, key);
    return fromEn || fallback || key;
  }

  /** {@link t} with `{name}` placeholders filled from `params`. */
  tp(key: string, params: Record<string, string | number>, fallback?: string): string {
    return this.t(key, fallback).replace(/\{(\w+)\}/g, (m, name: string) => (name in params ? String(params[name]) : m));
  }

  /** Picks the active language's variant of a bilingual value (catalog data that carries both). */
  pick<T>(en: T, hi: T | undefined | null): T {
    return this.locale() === 'hi' && hi !== undefined && hi !== null ? hi : en;
  }

  /** Locale-aware number formatting. */
  num(value: number, options?: Intl.NumberFormatOptions): string {
    return new Intl.NumberFormat(this.intlLocale(), options).format(value);
  }

  /** Clock text such as `09:35 AM – 10:54 AM` with AM/PM in the active language. */
  clock(text: string): string {
    if (this.locale() !== 'hi' || !text) return text;
    return text.replace(/\bAM\b/g, 'पूर्वाह्न').replace(/\bPM\b/g, 'अपराह्न');
  }

  /** Locale-aware date; accepts a Date, timestamp or ISO string. */
  date(value: Date | number | string, options?: Intl.DateTimeFormatOptions): string {
    const d = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(d.getTime())) return '';
    return new Intl.DateTimeFormat(this.intlLocale(), options).format(d);
  }

  private applyLocale(next: HubLocale): void {
    this.locale.set(next);
    this.doc?.documentElement?.setAttribute('lang', next);
    if (this.isBrowser) this.fetchRemoteOverrides(next);
  }

  private fetchRemoteOverrides(lang: HubLocale): void {
    if (this.remoteOverrides()[lang]) return;
    this.http
      .get<Record<string, string>>(`${REMOTE_I18N_BASE}/${lang}?ns=hub`)
      .pipe(catchError(() => of(null)))
      .subscribe((mapData) => {
        if (!mapData || typeof mapData !== 'object') return;
        const clean: Record<string, string> = {};
        for (const [k, v] of Object.entries(mapData)) {
          if (typeof v === 'string') clean[k] = v;
        }
        this.remoteOverrides.update((cur) => ({ ...cur, [lang]: clean }));
      });
  }

  private browserLanguages(): readonly string[] {
    try {
      const nav = this.doc.defaultView?.navigator;
      if (!nav) return [];
      if (nav.languages?.length) return nav.languages;
      return nav.language ? [nav.language] : [];
    } catch {
      return [];
    }
  }

  private writeCookie(locale: HubLocale): void {
    try {
      const loc = this.doc.defaultView?.location;
      this.doc.cookie = buildLangCookie(locale, loc?.hostname ?? '', loc?.protocol === 'https:');
    } catch {
      // Cookies disabled: the choice still applies for this visit.
    }
  }

  private safeReadCookie(): string | null {
    try {
      return readCookie(this.doc.cookie ?? '', LANG_COOKIE);
    } catch {
      return null;
    }
  }

  private safeReadStorage(): string | null {
    try {
      return localStorage.getItem(LEGACY_STORAGE_KEY);
    } catch {
      return null;
    }
  }
}

function lookupDotted(obj: JsonRecord, path: string): string | null {
  let cur: unknown = obj;
  for (const part of path.split('.')) {
    if (!cur || typeof cur !== 'object' || !(part in (cur as JsonRecord))) {
      return null;
    }
    cur = (cur as JsonRecord)[part];
  }
  return typeof cur === 'string' ? cur : null;
}
