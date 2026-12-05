import { describe, expect, it } from 'vitest';
import enJson from '../../assets/i18n/en.json';
import hiJson from '../../assets/i18n/hi.json';
import { ECOSYSTEM_APPS } from './apps.catalog';
import { CREATOR_CHANNELS, HUB_TOOLS, MEMBERSHIP_PLANS, ROADMAP_MILESTONES } from './creators-plans.catalog';

describe('ecosystem hub content integrity', () => {
  it('covers all 7 apps with audiences, highlights and valid URLs', () => {
    expect(ECOSYSTEM_APPS.length).toBe(7);
    const slugs = new Set(ECOSYSTEM_APPS.map((a) => a.slug));
    expect(slugs.size).toBe(ECOSYSTEM_APPS.length);

    for (const app of ECOSYSTEM_APPS) {
      expect(app.capabilities.length).toBeGreaterThanOrEqual(3);
      expect(app.highlights.length).toBe(3);
      expect(['Families', 'Students & Schools', 'Creators', 'About Me']).toContain(app.audience);
      expect(app.workflows.length).toBeGreaterThanOrEqual(2);
      expect(app.faqs.length).toBeGreaterThanOrEqual(1);
    }

    const toolSlugs = new Set(HUB_TOOLS.map((t) => t.slug));
    for (const app of ECOSYSTEM_APPS) {
      if (app.relatedToolSlug) expect(toolSlugs.has(app.relatedToolSlug), app.slug).toBe(true);
    }

    const portfolio = ECOSYSTEM_APPS.find((a) => a.slug === 'portfolio');
    expect(portfolio?.url).toBe('https://portfolio.keshavsingh.in');
  });

  it('provides 4 interactive tools with worked examples, instructions & methodologies', () => {
    expect(HUB_TOOLS.length).toBe(4);
    const appSlugs = new Set(ECOSYSTEM_APPS.map((a) => a.slug));
    for (const tool of HUB_TOOLS) {
      expect(tool.howToUse.length).toBeGreaterThanOrEqual(3);
      expect(tool.methodology.length).toBeGreaterThanOrEqual(3);
      expect(tool.workedExample.steps.length).toBeGreaterThanOrEqual(2);
      expect(tool.faqs.length).toBeGreaterThanOrEqual(2);
      expect(appSlugs.has(tool.relatedAppSlug)).toBe(true);
    }
  });

  it('keeps English and Hindi i18n JSON files synchronized for all keys', () => {
    function flattenKeys(obj: Record<string, unknown>, prefix = ''): string[] {
      return Object.entries(obj).flatMap(([k, v]) => {
        const key = prefix ? `${prefix}.${k}` : k;
        return v && typeof v === 'object' ? flattenKeys(v as Record<string, unknown>, key) : [key];
      });
    }
    const enKeys = flattenKeys(enJson as Record<string, unknown>).sort();
    const hiKeys = flattenKeys(hiJson as Record<string, unknown>).sort();
    expect(hiKeys).toEqual(enKeys);
  });

  it('exposes official YouTube creator channels, membership tiers, and shipped changelog milestones', () => {
    expect(CREATOR_CHANNELS.length).toBe(3);
    expect(MEMBERSHIP_PLANS.length).toBe(3);
    expect(ROADMAP_MILESTONES.every((m) => m.status === 'Shipped' || m.status === 'In Progress')).toBe(true);
  });
});
