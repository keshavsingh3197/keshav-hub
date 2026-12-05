import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS } from '../../data/apps.catalog';
import { I18nHubService } from '../../services/i18n-hub.service';
import { SeoHubService } from '../../services/seo-hub.service';
import { appSchema } from '../../services/structured-data';

@Component({
  selector: 'app-app-detail-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (app(); as item) {
      <section class="page-header">
        <div class="container">
          <div class="breadcrumb">
            <a routerLink="/">{{ i18n.t('nav.home') }}</a> / <a routerLink="/apps">{{ i18n.t('nav.apps') }}</a> /
            <span>{{ i18n.t('items.apps.' + item.slug + '.name', item.name) }}</span>
          </div>
          <span class="eyebrow">For {{ item.audience }}</span>
          <h1>{{ i18n.t('items.apps.' + item.slug + '.name', item.name) }}</h1>
          <p class="lead">{{ i18n.t('items.apps.' + item.slug + '.shortTagline', item.shortTagline) }}</p>
          <div class="header-actions">
            @if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary">{{ item.ctaLabel }} &#8599;</a>
            }
            @if (item.relatedToolSlug) {
              <a [routerLink]="['/tools', item.relatedToolSlug]" class="btn btn-outline">Try the free calculator</a>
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
          <ul>
            @for (cap of item.capabilities; track cap) {
              <li>{{ cap }}</li>
            }
          </ul>

          <h2>How it works</h2>
          <div class="grid-3">
            @for (wf of item.workflows; track wf.title) {
              <article class="card">
                <h3>{{ wf.title }}</h3>
                <p>{{ wf.detail }}</p>
              </article>
            }
          </div>

          <h2>Your privacy</h2>
          <div class="callout">{{ item.privacyAndTrust }}</div>

          <h2>Questions people ask</h2>
          @for (faq of item.faqs; track faq.question) {
            <div class="card faq-card">
              <h3>{{ faq.question }}</h3>
              <p>{{ faq.answer }}</p>
            </div>
          }

          <div class="next-links">
            @if (item.url.startsWith('http')) {
              <a [href]="item.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ item.ctaLabel }} &#8599;</a>
            }
            <a routerLink="/apps" class="btn btn-outline btn-sm">See all my apps</a>
          </div>
        </div>
      </section>
    } @else {
      <section class="section">
        <div class="container card">
          <h1>App not found</h1>
          <p>This app page doesn't exist. Have a look at everything I've built instead.</p>
          <a routerLink="/apps" class="btn btn-primary">See all apps</a>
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
  `,
})
export class AppDetailPageComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoHubService);
  readonly i18n = inject(I18nHubService);
  readonly currentSlug = signal('');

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
