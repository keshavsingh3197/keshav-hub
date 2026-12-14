import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS } from '../../data/apps.catalog';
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
          <span class="eyebrow">For {{ item.audience }}</span>
          <h1>{{ i18n.t('items.apps.' + item.slug + '.name', item.name) }}</h1>
          <p class="lead">{{ i18n.t('items.apps.' + item.slug + '.shortTagline', item.shortTagline) }}</p>
          <div class="header-actions">
            @if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary">{{ item.ctaLabel }} <app-icon name="external" [size]="15" /><span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span></a>
            }
            @if (item.relatedToolSlug) {
              <a [routerLink]="['/tools', item.relatedToolSlug]" class="btn btn-outline"><app-icon name="calculator" [size]="16" /> Try the free calculator</a>
            }
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container prose">
          <div class="highlights">
            @for (h of item.highlights; track h) {
              <div class="card highlight"><span class="tick" aria-hidden="true">&#10003;</span> {{ h }}</div>
            }
          </div>

          <h2>What it is</h2>
          <p>{{ item.summary }}</p>
          <p><strong>Who it's for:</strong> {{ item.whoItIsFor }}</p>

          <h2>What you can do</h2>
          <ul class="tick-list caps">
            @for (cap of item.capabilities; track cap) {
              <li>{{ cap }}</li>
            }
          </ul>

          <h2>How it works</h2>
          <ol class="grid-3 steps">
            @for (wf of item.workflows; track wf.title; let i = $index) {
              <li class="card step">
                <span class="step-num" aria-hidden="true">{{ i + 1 }}</span>
                <h3>{{ wf.title }}</h3>
                <p>{{ wf.detail }}</p>
              </li>
            }
          </ol>

          <h2>Your privacy</h2>
          <div class="callout privacy"><span class="icon-chip sm privacy-chip" aria-hidden="true"><app-icon name="shield" [size]="18" /></span><p>{{ item.privacyAndTrust }}</p></div>

          <h2>Questions people ask</h2>
          @for (faq of item.faqs; track faq.question) {
            <div class="card faq-card">
              <h3>{{ faq.question }}</h3>
              <p>{{ faq.answer }}</p>
            </div>
          }

          <div class="next-links">
            @if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ item.ctaLabel }} <app-icon name="external" [size]="14" /><span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span></a>
            }
            <a routerLink="/apps" class="btn btn-outline btn-sm">See all my apps</a>
          </div>
        </div>
      </section>
    } @else {
      <section class="section">
        <div class="container">
          <div class="empty-state">
            <span class="empty-ico" aria-hidden="true"><app-icon name="search" [size]="26" /></span>
            <h1 class="nf-title">App not found</h1>
            <p>{{ i18n.t('ui.appNotFound') }}</p>
            <ul class="nf-list">
              @for (a of allApps; track a.slug) {
                <li><a [routerLink]="['/apps', a.slug]">{{ i18n.t('items.apps.' + a.slug + '.name', a.name) }}</a></li>
              }
            </ul>
            <a routerLink="/apps" class="btn btn-primary">See all apps</a>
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
    @media (max-width: 520px) { .header-actions .btn { flex: 1 1 100%; } }
  `,
})
export class AppDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoHubService);
  readonly i18n = inject(I18nHubService);
  readonly currentSlug = signal('');
  readonly allApps = ECOSYSTEM_APPS;

  readonly app = computed(() => {
    const slug = this.currentSlug();
    return ECOSYSTEM_APPS.find((a) => a.slug === slug) ?? null;
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.currentSlug.set(params.get('slug') ?? '');
      const item = this.app();
      if (item) {
        this.seo.update({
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
