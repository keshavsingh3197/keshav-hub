import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HUB_TOOLS } from '../../data/creators-plans.catalog';
import { TOOL_VISUALS, VisualIdentity, gradientOf, visualOf } from '../../data/visuals';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent } from '../../ui/icon.component';

@Component({
  selector: 'app-tools-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home', 'Home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.tools', 'Tools') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('sections.toolsEyebrow') }}</span>
        <h1>{{ i18n.t('pages.toolsTitle') }}</h1>
        <p class="lead">{{ i18n.t('pages.toolsLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-2 tools-grid">
          @for (tool of tools; track tool.slug) {
            <a [routerLink]="['/tools', tool.slug]" class="card card-interactive tile tool-item">
              <span class="tool-banner" aria-hidden="true" [style.background]="gradient(visual(tool.slug))">
                <app-icon [name]="visual(tool.slug).icon" [size]="40" [stroke]="1.5" />
              </span>
              <div class="tool-body">
                <span class="badge badge-accent">{{ i18n.t('items.tools.' + tool.slug + '.badge', tool.badge) }}</span>
                <h2>{{ i18n.t('items.tools.' + tool.slug + '.title', tool.title) }}</h2>
                <p>{{ i18n.t('items.tools.' + tool.slug + '.shortDesc', tool.shortDesc) }}</p>
                <span class="tile-go">{{ i18n.t('common.launchCalculator') }}</span>
              </div>
            </a>
          }
        </div>

        <div class="prose tools-editorial">
          <h2>{{ i18n.t('toolsPage.howTitle') }}</h2>
          <p>{{ i18n.t('toolsPage.howText') }}</p>
          <ul>
            <li><strong>{{ i18n.t('toolsPage.calendarLabel') }}</strong> {{ i18n.t('toolsPage.calendarText') }}</li>
            <li><strong>{{ i18n.t('toolsPage.creatorsLabel') }}</strong> {{ i18n.t('toolsPage.creatorsText') }}</li>
          </ul>
          <p>
            {{ i18n.t('toolsPage.eachPage') }} <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">{{ i18n.t('toolsPage.panchangApp') }}</a>{{ i18n.t('toolsPage.eachPageEnd') }}
          </p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .tools-grid { margin-bottom: 2.5rem; }
    .tool-item { padding: 0; overflow: hidden; gap: 0; }
    .tool-banner { height: 112px; display: grid; place-items: center; color: #fff; position: relative; overflow: hidden; }
    .tool-banner::after { content: ''; position: absolute; inset: 0; background: radial-gradient(18rem 8rem at 85% 0%, rgba(255, 255, 255, 0.22), transparent 70%); }
    .tool-banner app-icon { transition: transform 200ms ease; }
    .tool-item:hover .tool-banner app-icon, .tool-item:focus-visible .tool-banner app-icon { transform: scale(1.12) rotate(-4deg); }
    .tool-body .badge { margin-top: -1.95rem; position: relative; z-index: 1; background: var(--surface); border: 1px solid var(--border-soft); box-shadow: var(--shadow-sm); }
    .tool-body { padding: 1.15rem 1.25rem 1.25rem; display: flex; flex-direction: column; gap: 0.6rem; flex: 1; }
    .tool-body h2 { margin: 0; font-size: 1.18rem; }
  `,
})
export class ToolsPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly tools = HUB_TOOLS;
  readonly gradient = gradientOf;
  visual(slug: string): VisualIdentity {
    return visualOf(TOOL_VISUALS, slug);
  }
}
