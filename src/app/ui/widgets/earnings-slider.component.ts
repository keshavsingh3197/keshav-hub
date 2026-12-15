import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nHubService } from '../../services/i18n-hub.service';
import { GeoTier, NicheTier, calculateYouTubeEarnings } from '../../utils/tools-math';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'app-earnings-slider',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <div class="card widget">
      <span class="icon-chip" style="background: linear-gradient(135deg, #dc2626, #f97316)"><app-icon name="youtube" [size]="22" /></span>
      <h3>{{ i18n.t('earnings.title') }}</h3>
      <p class="muted">{{ i18n.t('earnings.sub') }}</p>

      <label class="slider">
        <span>{{ i18n.t('earnings.long') }} <strong>{{ fmt(longViews()) }}</strong> {{ i18n.t('earnings.perMonth') }}</span>
        <input type="range" min="0" max="1000000" step="5000" [value]="longViews()" (input)="longViews.set(num($event))" [attr.aria-label]="i18n.t('earnings.longAria')" />
      </label>
      <label class="slider">
        <span>{{ i18n.t('earnings.shorts') }} <strong>{{ fmt(shortsViews()) }}</strong> {{ i18n.t('earnings.perMonth') }}</span>
        <input type="range" min="0" max="10000000" step="50000" [value]="shortsViews()" (input)="shortsViews.set(num($event))" [attr.aria-label]="i18n.t('earnings.shortsAria')" />
      </label>
      <div class="pills" role="group" [attr.aria-label]="i18n.t('earnings.geoAria')">
        @for (g of geos; track g.id) {
          <button type="button" class="pill-btn" [class.active]="geo() === g.id" [attr.aria-pressed]="geo() === g.id" (click)="geo.set(g.id)">{{ i18n.t(g.key) }}</button>
        }
      </div>

      <div class="out">
        <div><span>{{ i18n.t('earnings.monthly') }}</span><strong>{{ rupees(result().totalCombinedInr) }}</strong></div>
        <div class="bars" aria-hidden="true">
          <div class="b long" [style.flex-grow]="result().longRevenueUsd || 0.0001"></div>
          <div class="b shorts" [style.flex-grow]="result().shortsRevenueUsd || 0.0001"></div>
        </div>
        <small class="muted"><span class="dot long"></span>{{ i18n.t('earnings.longShort') }} {{ rupees(inr(result().longRevenueUsd)) }} · <span class="dot shorts"></span>{{ i18n.t('earnings.shortsShort') }} {{ rupees(inr(result().shortsRevenueUsd)) }}</small>
      </div>
      <a routerLink="/tools/youtube-earnings-estimator" class="more">{{ i18n.t('earnings.more') }} <app-icon name="arrow" [size]="14" /></a>
    </div>
  `,
  styles: `
    .widget { display: grid; gap: 0.7rem; align-content: start; }
    h3 { margin: 0.2rem 0 0; }
    .muted { color: var(--text-muted); margin: 0; }
    .slider { display: grid; gap: 0.3rem; font-size: 0.9rem; }
    .slider input { width: 100%; accent-color: var(--primary); }
    .pills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .out { padding: 0.9rem 1rem; border-radius: 12px; background: var(--surface-alt); border: 1px solid var(--border-soft); display: grid; gap: 0.5rem; }
    .out span { font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--text-subtle); display: block; }
    .out strong { font-size: 1.6rem; color: var(--primary); }
    .bars { display: flex; height: 10px; border-radius: 999px; overflow: hidden; gap: 2px; }
    .b { flex-basis: 0; transition: flex-grow 200ms ease; }
    .long, .dot.long { background: #2563eb; }
    .shorts, .dot.shorts { background: #f97316; }
    .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 0.25rem; }
    .more { font-size: 0.88rem; font-weight: 600; display: inline-flex; gap: 0.3rem; align-items: center; }
  `,
})
export class EarningsSliderComponent {
  readonly i18n = inject(I18nHubService);
  readonly geos: { id: GeoTier; key: string }[] = [
    { id: 'india', key: 'earnings.geoIndia' },
    { id: 'mixed', key: 'earnings.geoMixed' },
    { id: 'international', key: 'earnings.geoAbroad' },
  ];
  readonly longViews = signal(50000);
  readonly shortsViews = signal(500000);
  readonly geo = signal<GeoTier>('india');
  private readonly niche: NicheTier = 'entertainment';

  readonly result = computed(() =>
    calculateYouTubeEarnings({
      monthlyLongViews: this.longViews(),
      monthlyShortsViews: this.shortsViews(),
      geoTier: this.geo(),
      nicheTier: this.niche,
      monthlySponsorsUsd: 0,
      currentWatchHours: 0,
      currentShorts90dViews: 0,
    }),
  );

  num(e: Event): number {
    const v = Number((e.target as HTMLInputElement).value);
    return Number.isFinite(v) && v >= 0 ? v : 0;
  }

  inr(usd: number): number {
    return Math.round(usd * 85);
  }

  fmt(n: number): string {
    return this.i18n.num(n);
  }

  rupees(n: number): string {
    return this.i18n.num(n, { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  }
}
