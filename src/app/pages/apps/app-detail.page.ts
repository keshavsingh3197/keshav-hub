import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS } from '../../data/apps.catalog';
import { AUDIENCE_KEYS, localizeApp } from '../../data/apps.catalog.hi';
import { I18nHubService } from '../../services/i18n-hub.service';
import { SeoHubService } from '../../services/seo-hub.service';
import { appSchema } from '../../services/structured-data';
import { IconComponent } from '../../ui/icon.component';

@Component({
  selector: 'app-app-detail-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    @if (app(); as item) {
      <section class="page-header">
        <div class="container">
          <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')">
            <a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <a routerLink="/apps">{{ i18n.t('nav.apps') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('items.apps.' + item.slug + '.name', item.name) }}</span>
          </nav>
          <span class="eyebrow">{{ i18n.tp('appDetail.forAudience', { audience: i18n.t(audienceKeys[item.audience]) }) }}</span>
          <h1>{{ i18n.t('items.apps.' + item.slug + '.name', item.name) }}</h1>
          <p class="lead">{{ i18n.t('items.apps.' + item.slug + '.shortTagline', item.shortTagline) }}</p>
          <div class="header-actions">
            @if (item.embedPlayUrl) {
              <button type="button" class="btn btn-primary" (click)="launchInlineGame()">
                {{ playActive() ? 'Game Running Below' : item.ctaLabel + ' (In Browser)' }}
              </button>
              <a [href]="item.embedPlayUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Open Fullscreen <app-icon name="external" [size]="15" /><span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span></a>
            } @else if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary">{{ item.ctaLabel }} <app-icon name="external" [size]="15" /><span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span></a>
            }
            @if (item.relatedToolSlug) {
              <a [routerLink]="['/tools', item.relatedToolSlug]" class="btn btn-outline"><app-icon name="calculator" [size]="16" /> {{ i18n.t('appDetail.tryCalculator') }}</a>
            }
          </div>
        </div>
      </section>

      @if (item.embedPlayUrl) {
        <section class="section-tight" id="play-stage">
          <div class="container">
            <div class="card game-stage-card">
              @if (playActive() && safeEmbedUrl(); as frameUrl) {
                <div class="game-frame-wrap">
                  <iframe
                    [src]="frameUrl"
                    title="Play {{ item.name }}"
                    allow="autoplay; fullscreen; gamepad"
                    allowfullscreen
                    loading="lazy"
                    class="game-frame">
                  </iframe>
                </div>
                <div class="game-bar">
                  <span class="muted">Click inside the game to focus keyboard & sound · Move: A/D · Jump: Space · Attack: J · Astra: Q · Maha-Astra: U · Heroes: 1–9 · Vimana: F · Hindi/EN: L</span>
                  <a [href]="item.embedPlayUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Fullscreen &#8599;</a>
                </div>
              } @else {
                <div class="game-launcher">
                  <span class="eyebrow">Play Free in Browser</span>
                  <h2>Ready to begin the journey across all 7 Kands?</h2>
                  <p class="muted">Play with keyboard, mouse or game controller — complete with hand-painted scenes, spoken narration, Sanskrit shlokas and Indian raag music.</p>
                  <div class="header-actions" style="justify-content:center;">
                    <button type="button" class="btn btn-primary" (click)="launchInlineGame()">Launch {{ item.name }}</button>
                    <a [href]="item.embedPlayUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Open Fullscreen Window &#8599;</a>
                  </div>
                </div>
              }
            </div>
          </div>
        </section>
      }

      <section class="section">
        <div class="container prose">
          <div class="highlights">
            @for (h of item.highlights; track $index) {
              <div class="card highlight"><span class="tick" aria-hidden="true">&#10003;</span> {{ h }}</div>
            }
          </div>

          <h2>{{ i18n.t('appDetail.whatItIs') }}</h2>
          <p>{{ item.summary }}</p>
          <p><strong>{{ i18n.t('appDetail.whoFor') }}</strong> {{ item.whoItIsFor }}</p>

          <h2>{{ i18n.t('appDetail.whatYouCanDo') }}</h2>
          <ul class="tick-list caps">
            @for (cap of item.capabilities; track $index) {
              <li>{{ cap }}</li>
            }
          </ul>

          <h2>{{ i18n.t('appDetail.howItWorks') }}</h2>
          <ol class="grid-3 steps">
            @for (wf of item.workflows; track $index; let i = $index) {
              <li class="card step">
                <span class="step-num" aria-hidden="true">{{ i + 1 }}</span>
                <h3>{{ wf.title }}</h3>
                <p>{{ wf.detail }}</p>
              </li>
            }
          </ol>

          <h2>{{ i18n.t('appDetail.privacy') }}</h2>
          <div class="callout privacy"><span class="icon-chip sm privacy-chip" aria-hidden="true"><app-icon name="shield" [size]="18" /></span><p>{{ item.privacyAndTrust }}</p></div>

          <h2>{{ i18n.t('appDetail.faqs') }}</h2>
          @for (faq of item.faqs; track $index) {
            <div class="card faq-card">
              <h3>{{ faq.question }}</h3>
              <p>{{ faq.answer }}</p>
            </div>
          }

          <div class="next-links">
            @if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ item.ctaLabel }} <app-icon name="external" [size]="14" /><span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span></a>
            }
            <a routerLink="/apps" class="btn btn-outline btn-sm">{{ i18n.t('appDetail.seeAll') }}</a>
          </div>
        </div>
      </section>
    } @else {
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <span class="empty-ico" aria-hidden="true"><app-icon name="search" [size]="26" /></span>
            <h1 class="nf-title">{{ i18n.t('appDetail.notFound') }}</h1>
            <p>{{ i18n.t('ui.appNotFound') }}</p>
            <ul class="nf-list">
              @for (a of allApps; track a.slug) {
                <li><a [routerLink]="['/apps', a.slug]">{{ i18n.t('items.apps.' + a.slug + '.name', a.name) }}</a></li>
              }
            </ul>
            <a routerLink="/apps" class="btn btn-primary">{{ i18n.t('sections.compareApps') }}</a>
          </div>
        </div>
      </section>
    }
  `,
  styles: `
    .header-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.25rem; }
    .faq-card { margin-bottom: 0.85rem; }
    .faq-card h3 { margin-top: 0; }
    .highlights { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 0.75rem; margin-bottom: 1.5rem; }
    .highlight { display: flex; gap: 0.6rem; align-items: flex-start; font-weight: 600; }
    .tick { color: var(--success); font-weight: 800; }
    .next-links { display: flex; flex-wrap: wrap; gap: 0.65rem; margin-top: 2rem; }
    .caps { margin-bottom: 1.2rem; color: var(--text-muted); }
    .steps { list-style: none; padding: 0; margin: 0 0 1.2rem; }
    .step { position: relative; margin: 0; padding-top: 2.6rem; }
    .step h3 { margin-top: 0; }
    .step p { margin: 0; }
    .step-num { position: absolute; top: 0.9rem; left: clamp(1.1rem, 2.5vw, 1.5rem); width: 1.8rem; height: 1.8rem; border-radius: 50%; display: grid; place-items: center; font-size: 0.85rem; font-weight: 800; background: var(--primary-soft); color: var(--primary); }
    .privacy { display: flex; gap: 0.85rem; align-items: flex-start; border-color: color-mix(in srgb, var(--success) 35%, transparent); background: var(--success-soft); }
    .privacy p { margin: 0; color: var(--text); }
    .privacy-chip { background: linear-gradient(135deg, #059669, #0d9488); }
    .nf-title { margin: 0; font-size: var(--fs-h2); }
    .nf-list { list-style: none; padding: 0; margin: 0 0 0.75rem; display: grid; gap: 0.35rem; }
    .game-stage-card { padding: 0; overflow: hidden; }
    .game-launcher { text-align: center; padding: 2.5rem 1.5rem; background: linear-gradient(135deg, rgba(217,119,6,0.12), rgba(185,28,28,0.10)); }
    .game-launcher h2 { margin-top: 0.4rem; }
    .game-frame-wrap { position: relative; width: 100%; aspect-ratio: 16 / 9; background: #100b14; }
    .game-frame { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; display: block; }
    .game-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.75rem; padding: 0.75rem 1rem; font-size: 0.85rem; border-top: 1px solid var(--border); }
    @media (max-width: 520px) { .header-actions .btn { flex: 1 1 100%; } }
  `,
})
export class AppDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoHubService);
  private readonly sanitizer = inject(DomSanitizer);
  readonly i18n = inject(I18nHubService);
  readonly currentSlug = signal('');
  readonly allApps = ECOSYSTEM_APPS;
  readonly audienceKeys = AUDIENCE_KEYS;
  readonly playActive = signal(false);

  readonly app = computed(() => {
    const slug = this.currentSlug();
    const found = ECOSYSTEM_APPS.find((a) => a.slug === slug);
    return found ? localizeApp(found, this.i18n.locale()) : null;
  });

  readonly safeEmbedUrl = computed<SafeResourceUrl | null>(() => {
    const url = this.app()?.embedPlayUrl;
    if (!url || !url.startsWith('/games/')) return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  launchInlineGame(): void {
    this.playActive.set(true);
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.currentSlug.set(params.get('slug') ?? '');
      this.playActive.set(false);
      const item = ECOSYSTEM_APPS.find((a) => a.slug === this.currentSlug());
      if (item) {
        this.seo.update({
          localized: () => {
            if (!this.i18n.isHindi()) return { title: `${item.name} — ${item.badge} | keshavsingh.in`, description: item.shortTagline };
            const k = `items.apps.${item.slug}`;
            return {
              title: `${this.i18n.t(k + '.name', item.name)} — ${this.i18n.t(k + '.badge', item.badge)} | keshavsingh.in`,
              description: this.i18n.t(k + '.shortTagline', item.shortTagline),
            };
          },
          title: `${item.name} — ${item.badge} | keshavsingh.in`,
          description: item.shortTagline,
          path: `/apps/${item.slug}`,
          crumbName: item.name,
          schema: appSchema(item),
        });
      }
    });
  }
}
