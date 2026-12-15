import { describe, expect, it } from 'vitest';
import enBundle from '../../assets/i18n/en.json';
import hiBundle from '../../assets/i18n/hi.json';
import {
  buildLangCookie,
  localeFromLanguages,
  readCookie,
  resolveInitialLocale,
} from './i18n-hub.service';

describe('resolveInitialLocale', () => {
  it('prefers the shared ks_lang cookie over everything the visitor did not choose', () => {
    expect(resolveInitialLocale({ cookie: 'hi', legacy: 'en', languages: ['en-US'], siteDefault: 'en' })).toBe('hi');
    expect(resolveInitialLocale({ cookie: 'en', legacy: 'hi', languages: ['hi-IN'], siteDefault: 'hi' })).toBe('en');
  });

  it('falls back to the legacy storage key when there is no cookie', () => {
    expect(resolveInitialLocale({ cookie: null, legacy: 'hi', languages: ['en-GB'] })).toBe('hi');
  });

  it('uses the browser/OS language list before the site default', () => {
    expect(resolveInitialLocale({ languages: ['hi-IN', 'en-US'], siteDefault: 'en' })).toBe('hi');
    expect(resolveInitialLocale({ languages: ['fr-FR', 'en-IN'], siteDefault: 'hi' })).toBe('en');
    expect(resolveInitialLocale({ languages: ['de', 'fr'], siteDefault: 'hi' })).toBe('hi');
  });

  it('ends at English when nothing matches', () => {
    expect(resolveInitialLocale({})).toBe('en');
    expect(resolveInitialLocale({ languages: ['ta-IN'], siteDefault: 'xx' })).toBe('en');
  });

  it('ignores values that are not exactly hi or en', () => {
    expect(resolveInitialLocale({ cookie: 'HI', legacy: 'hindi', languages: ['en-US'] })).toBe('en');
    expect(resolveInitialLocale({ cookie: '<script>', legacy: 'fr', languages: ['hi'] })).toBe('hi');
  });

  it('honours a forced admin policy above the visitor choice', () => {
    expect(resolveInitialLocale({ policy: { forceLocale: true, locale: 'hi' }, cookie: 'en', languages: ['en'] })).toBe('hi');
    expect(resolveInitialLocale({ policy: { forceLocale: false, locale: 'hi' }, cookie: 'en' })).toBe('en');
    expect(resolveInitialLocale({ policy: { forceLocale: true, locale: 'fr' }, cookie: 'en' })).toBe('en');
  });
});

describe('localeFromLanguages', () => {
  it('matches on the base language only', () => {
    expect(localeFromLanguages(['hi_IN'])).toBe('hi');
    expect(localeFromLanguages(['  EN-us '])).toBe('en');
    expect(localeFromLanguages(['hil', 'eng'])).toBeNull();
    expect(localeFromLanguages(null)).toBeNull();
  });
});

describe('language cookie', () => {
  it('reads ks_lang among other cookies', () => {
    expect(readCookie('a=1; ks_lang=hi; b=2', 'ks_lang')).toBe('hi');
    expect(readCookie('xks_lang=hi', 'ks_lang')).toBeNull();
  });

  it('shares across keshavsingh.in subdomains only', () => {
    expect(buildLangCookie('hi', 'panchang.keshavsingh.in', true)).toBe(
      'ks_lang=hi; path=/; max-age=31536000; SameSite=Lax; Secure; Domain=.keshavsingh.in',
    );
    expect(buildLangCookie('en', 'keshavsingh.in', true)).toContain('Domain=.keshavsingh.in');
    expect(buildLangCookie('en', 'localhost', false)).toBe('ks_lang=en; path=/; max-age=31536000; SameSite=Lax');
    expect(buildLangCookie('en', 'evilkeshavsingh.in', true)).not.toContain('Domain');
  });
});

describe('translation bundles', () => {
  function flatten(obj: Record<string, unknown>, prefix = ''): string[] {
    return Object.entries(obj).flatMap(([k, v]) =>
      v && typeof v === 'object' ? flatten(v as Record<string, unknown>, `${prefix}${k}.`) : [`${prefix}${k}`],
    );
  }

  it('has every key in both English and Hindi', () => {
    const en = flatten(enBundle as Record<string, unknown>).sort();
    const hi = flatten(hiBundle as Record<string, unknown>).sort();
    expect(hi.filter((k) => !en.includes(k))).toEqual([]);
    expect(en.filter((k) => !hi.includes(k))).toEqual([]);
  });
});
