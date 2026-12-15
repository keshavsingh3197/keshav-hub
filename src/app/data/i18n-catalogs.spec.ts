import { describe, expect, it } from 'vitest';
import enJson from '../../assets/i18n/en.json';
import hiJson from '../../assets/i18n/hi.json';
import { routes } from '../app.routes';
import { seoKeyOf } from '../app';
import { ECOSYSTEM_APPS } from './apps.catalog';
import { ECOSYSTEM_APPS_HI, localizeApp } from './apps.catalog.hi';
import { CREATOR_CHANNELS, CURATED_VIDEOS, HUB_TOOLS, MEMBERSHIP_PLANS, ROADMAP_MILESTONES } from './creators-plans.catalog';
import {
  CREATOR_CHANNELS_HI,
  CURATED_VIDEOS_HI,
  HUB_TOOLS_HI,
  MEMBERSHIP_PLANS_HI,
  ROADMAP_MILESTONES_HI,
} from './creators-plans.catalog.hi';
import { EKADASHI_EXPLAINER, FESTIVALS, HINDU_MONTHS } from './festivals.catalog';
import { EKADASHI_EXPLAINER_HI, FESTIVALS_HI, HINDU_MONTHS_HI, localizeFestival } from './festivals.catalog.hi';
import { choghadiyaTerm, monthTerm, panchangTerm, rashiTerm } from './panchang-terms';

const DEVANAGARI = /[ऀ-ॿ]/;

function lookup(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((cur, part) => (cur && typeof cur === 'object' ? (cur as Record<string, unknown>)[part] : undefined), obj);
}

describe('Hindi catalogs cover every English entry', () => {
  it('apps: every app has Hindi long-form text with matching list lengths', () => {
    for (const app of ECOSYSTEM_APPS) {
      const hi = ECOSYSTEM_APPS_HI[app.slug];
      expect(hi, app.slug).toBeTruthy();
      expect(hi.highlights).toHaveLength(app.highlights.length);
      expect(hi.capabilities).toHaveLength(app.capabilities.length);
      expect(hi.workflows).toHaveLength(app.workflows.length);
      expect(hi.faqs).toHaveLength(app.faqs.length);
      expect(hi.summary).toMatch(DEVANAGARI);
      expect(localizeApp(app, 'en')).toBe(app);
      expect(localizeApp(app, 'hi').url).toBe(app.url);
    }
  });

  it('tools, channels, videos, plans and roadmap have Hindi text', () => {
    for (const t of HUB_TOOLS) {
      const hi = HUB_TOOLS_HI[t.slug];
      expect(hi, t.slug).toBeTruthy();
      expect(hi.howToUse).toHaveLength(t.howToUse.length);
      expect(hi.methodology).toHaveLength(t.methodology.length);
      expect(hi.workedExample.steps).toHaveLength(t.workedExample.steps.length);
      expect(hi.faqs).toHaveLength(t.faqs.length);
      for (const field of ['title', 'badge', 'shortDesc']) {
        expect(lookup(hiJson, `items.tools.${t.slug}.${field}`), `${t.slug}.${field}`).toMatch(DEVANAGARI);
      }
    }
    for (const c of CREATOR_CHANNELS) expect(CREATOR_CHANNELS_HI[c.key]?.seriesList).toHaveLength(c.seriesList.length);
    for (const v of CURATED_VIDEOS) expect(CURATED_VIDEOS_HI[v.id]?.summary).toMatch(DEVANAGARI);
    for (const p of MEMBERSHIP_PLANS) expect(MEMBERSHIP_PLANS_HI[p.id]?.features).toHaveLength(p.features.length);
    expect(ROADMAP_MILESTONES_HI).toHaveLength(ROADMAP_MILESTONES.length);
  });

  it('festivals: every month, festival and explainer paragraph has Hindi text', () => {
    expect(HINDU_MONTHS_HI).toHaveLength(HINDU_MONTHS.length);
    expect(EKADASHI_EXPLAINER_HI).toHaveLength(EKADASHI_EXPLAINER.length);
    for (const f of FESTIVALS) {
      const hi = FESTIVALS_HI[f.slug];
      expect(hi, f.slug).toBeTruthy();
      expect(hi.whatItCelebrates).toMatch(DEVANAGARI);
      expect(Boolean(hi.regionalNote), `${f.slug} regionalNote`).toBe(Boolean(f.regionalNote));
      expect(localizeFestival(f, 'en')).toBe(f);
    }
  });
});

describe('route titles and descriptions', () => {
  it('have English bundle values equal to the route data and a Hindi translation', () => {
    for (const r of routes) {
      const data = r.data as { title?: string; description?: string } | undefined;
      if (!data?.title) continue;
      const key = seoKeyOf(r.path);
      expect(lookup(enJson, `seo.${key}.title`), key).toBe(data.title);
      expect(lookup(enJson, `seo.${key}.description`), key).toBe(data.description);
      expect(lookup(hiJson, `seo.${key}.title`), key).toMatch(DEVANAGARI);
      expect(lookup(hiJson, `seo.${key}.description`), key).toMatch(DEVANAGARI);
    }
  });
});

describe('Panchang terms', () => {
  it('translate limbs, compound tithis and weekdays only in Hindi', () => {
    expect(panchangTerm('Shukla Ekadashi', 'hi')).toBe('शुक्ल एकादशी');
    expect(panchangTerm('Uttara Bhadrapada', 'hi')).toBe('उत्तर भाद्रपद');
    expect(panchangTerm('Vishti (Bhadra)', 'hi')).toBe('विष्टि (भद्रा)');
    expect(panchangTerm('Wednesday', 'hi')).toBe('बुधवार');
    expect(panchangTerm('Shukla Ekadashi', 'en')).toBe('Shukla Ekadashi');
    expect(panchangTerm('Unknown thing', 'hi')).toBe('Unknown thing');
  });

  it('keeps month, rashi and choghadiya names apart from same-spelled nakshatras', () => {
    expect(monthTerm('Jyeshtha', 'hi')).toBe('ज्येष्ठ');
    expect(panchangTerm('Jyeshtha', 'hi')).toBe('ज्येष्ठा');
    expect(rashiTerm('Dhanu (Sagittarius)', 'hi')).toBe('धनु');
    expect(rashiTerm('Dhanu (Sagittarius)', 'en')).toBe('Dhanu (Sagittarius)');
    expect(choghadiyaTerm('Amrit (Nectar / Best)', 'hi', 'short')).toBe('अमृत');
    expect(choghadiyaTerm('Amrit (Nectar / Best)', 'en', 'short')).toBe('Amrit');
  });
});
