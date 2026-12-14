import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS, EcosystemAppDetail } from '../../data/apps.catalog';
import { APP_VISUALS, VisualIdentity, gradientOf, visualOf } from '../../data/visuals';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent } from '../../ui/icon.component';

type AudienceFilter = 'All' | EcosystemAppDetail['audience'];

@Component({
  selector: 'app-apps-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home', 'Home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.apps', 'Apps') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('sections.appsEyebrow') }}</span>
        <h1>{{ i18n.t('pages.appsTitle') }}</h1>
        <p class="lead">{{ i18n.t('pages.appsLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="controls-bar card">
          <div class="pill-bar" role="group" aria-label="Filter apps by who they are for">
            @for (a of audiences; track a) {
              <button type="button" class="pill-btn" [class.active]="selected() === a" [attr.aria-pressed]="selected() === a" (click)="selected.set(a)">
                {{ a === 'All' ? 'Everyone' : a }}
              </button>
            }
          </div>
          <div class="search-box">
            <label for="app-filter-q" class="visually-hidden">Search apps</label>
            <input id="app-filter-q" type="search" class="input" maxlength="60"
              placeholder="Search: Panchang, quiz, family, video..."
              [ngModel]="query()" (ngModelChange)="query.set($event)" />
          </div>
        </div>
        <p class="result-count" role="status" aria-live="polite">
          {{ filteredApps().length }} {{ filteredApps().length === 1 ? 'app' : 'apps' }}
        </p>

        <div class="grid-2 apps-list">
          @for (app of filteredApps(); track app.slug) {
            <article class="card card-interactive app-card">
              <div class="app-banner" [style.background]="gradient(visual(app.slug))">
                <app-icon [name]="visual(app.slug).icon" [size]="38" [stroke]="1.5" />
                <span class="aud">{{ app.audience }}</span>
              </div>
              <div class="app-body">
                <h2><a [routerLink]="['/apps', app.slug]">{{ i18n.t('items.apps.' + app.slug + '.name', app.name) }}</a></h2>
                <p class="muted">{{ i18n.t('items.apps.' + app.slug + '.shortTagline', app.shortTagline) }}</p>
                <ul class="hl">
                  @for (h of app.highlights; track h) {
                    <li><app-icon name="check" [size]="15" [stroke]="2.4" /> {{ h }}</li>
                  }
                </ul>
                <div class="app-actions">
                  @if (app.url.startsWith('http')) {
                    <a [href]="app.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ i18n.t('common.open') }} <app-icon name="external" [size]="14" /></a>
                  }
                  <a [routerLink]="['/apps', app.slug]" class="btn btn-outline btn-sm">{{ i18n.t('common.learnMore') }}</a>
                </div>
              </div>
            </article>
          } @empty {
            <div class="empty-state">
              <span class="empty-ico" aria-hidden="true"><app-icon name="search" [size]="22" /></span>
              <h3>Nothing matches that search</h3>
              <p>Try a different word, or show every app.</p>
              <button type="button" class="btn btn-outline btn-sm" (click)="selected.set('All'); query.set('')">Show all apps</button>
            </div>
          }
        </div>

        <div class="section-tight prose">
          <h2>Why I build these</h2>
          <p>
            Each app started with a small, real need at home or in my community: checking the day's tithi before a puja, keeping the
            household accounts tidy, running a quiz for local schools, or making animated stories for my YouTube channels. They are free
            to use, and one sign-in works across all of them, so you don't need a new account for each one.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .controls-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 0.75rem; }
    .result-count { margin: 0 0 1rem; font-size: 0.84rem; font-weight: 600; color: var(--text-subtle); }
    .search-box { min-width: 0; flex: 1 1 260px; max-width: 360px; }
    .apps-list { margin-bottom: 2rem; }
    .app-card { display: flex; flex-direction: column; padding: 0; overflow: hidden; }
    .app-card:focus-within { border-color: var(--primary); }
    .app-banner { height: 104px; display: flex; align-items: center; justify-content: space-between; padding: 0 1.25rem; color: #fff; }
    .aud { font-size: 0.75rem; font-weight: 700; background: rgba(255, 255, 255, 0.22); padding: 0.25rem 0.6rem; border-radius: 999px; }
    .app-body { display: flex; flex-direction: column; gap: 0.75rem; padding: 1.1rem 1.25rem 1.25rem; flex: 1; }
    .app-card h2 { margin: 0; font-size: 1.2rem; }
    .app-card h2 a { color: var(--text); }
    .muted { color: var(--text-muted); margin: 0; }
    .hl { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.4rem; font-size: 0.9rem; }
    .hl li { display: flex; gap: 0.45rem; align-items: flex-start; }
    .hl app-icon { color: var(--success); flex-shrink: 0; margin-top: 0.15rem; }
    .app-actions { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: auto; }
  `,
})
export class AppsPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly gradient = gradientOf;
  readonly audiences: AudienceFilter[] = ['All', 'Families', 'Students & Schools', 'Creators', 'About Me'];
  readonly selected = signal<AudienceFilter>('All');
  readonly query = signal('');

  visual(slug: string): VisualIdentity {
    return visualOf(APP_VISUALS, slug);
  }

  readonly filteredApps = computed(() => {
    const a = this.selected();
    const q = this.query().trim().toLowerCase();
    return ECOSYSTEM_APPS.filter((app) => {
      if (a !== 'All' && app.audience !== a) return false;
      if (!q) return true;
      const hay = `${app.name} ${app.shortTagline} ${app.summary} ${app.highlights.join(' ')} ${app.capabilities.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  });
}
