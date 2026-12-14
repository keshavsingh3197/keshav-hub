import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MEMBERSHIP_PLANS, ROADMAP_MILESTONES } from '../../data/creators-plans.catalog';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent } from '../../ui/icon.component';

@Component({
  selector: 'app-plans-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.plans') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('sections.plansEyebrow') }}</span>
        <h1>{{ i18n.t('pages.plansTitle') }}</h1>
        <p class="lead">
          All public calculators, Vedic calendars, and app pages remain free forever. A single verified account unlocks saved multi-app workspaces, creator collaboration, and transparent tournament patronage.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3 plans-grid">
          @for (plan of plans; track plan.id) {
            <article class="card plan-card" [class.featured]="plan.highlighted" [attr.aria-labelledby]="'plan-' + plan.id">
              @if (plan.highlighted) {
                <span class="ribbon">{{ i18n.t('ui.recommended') }}</span>
              }
              <span class="badge badge-accent">{{ plan.badge }}</span>
              <h2 [id]="'plan-' + plan.id">{{ plan.name }}</h2>
              <p class="price">{{ plan.priceLabel }}</p>
              <p class="small"><strong>Ideal for:</strong> {{ plan.targetAudience }}</p>
              <p class="muted">{{ plan.description }}</p>
              <ul class="tick-list feat-list">
                @for (f of plan.features; track f) {
                  <li>{{ f }}</li>
                }
              </ul>
              <a [routerLink]="plan.ctaTarget" class="btn btn-sm plan-cta" [class.btn-primary]="plan.highlighted" [class.btn-outline]="!plan.highlighted">{{ plan.ctaLabel }}</a>
            </article>
          }
        </div>

        <div class="prose">
          <h2>How Membership &amp; Single Sign-On Work Together</h2>
          <p>
            Unlike closed platforms that force separate paid subscriptions inside every sub-tool, membership across
            <code>*.keshavsingh.in</code> centers on a single verified account managed via
            <a href="https://admin.keshavsingh.in" target="_blank" rel="noopener noreferrer">admin.keshavsingh.in</a>.
            Because every resource server verifies the same central identity token, once an account request is reviewed, you keep access across AnimStudio AI workspaces, SocialPulse Analytics benchmarks, and Pratiyogita coordination.
          </p>
          <p>
            Ready to request an approved creator workspace, discuss a sponsored competition, or collaborate on video tools? Submit a direct request through our
            <a routerLink="/contact" [queryParams]="{ topic: 'membership' }">Contact &amp; Membership Inquiry</a> page or explore the
            <a routerLink="/roadmap">2026–2027 Product Roadmap</a>.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: `
    .plans-grid { margin-bottom: 2.5rem; align-items: stretch; }
    .plan-card { position: relative; display: flex; flex-direction: column; }
    .plan-card.featured { border-color: var(--primary); box-shadow: 0 0 0 1px var(--primary), var(--shadow-lg); }
    .ribbon { position: absolute; top: -0.75rem; right: 1.1rem; padding: 0.22rem 0.75rem; border-radius: 999px; font-size: 0.74rem; font-weight: 700; letter-spacing: 0.03em; background: var(--primary); color: var(--on-primary); box-shadow: var(--shadow-sm); }
    .plan-card h2 { margin: 0.65rem 0 0.25rem; font-size: 1.35rem; }
    .price { font-size: clamp(1.35rem, 1.2rem + 0.6vw, 1.6rem); font-weight: 800; color: var(--primary); margin: 0.25rem 0 0.65rem; letter-spacing: -0.02em; }
    .small { font-size: 0.88rem; margin: 0 0 0.5rem; }
    .muted { color: var(--text-muted); font-size: 0.94rem; }
    .feat-list { color: var(--text-muted); font-size: 0.9rem; flex: 1; margin: 0.25rem 0 1.25rem; padding-top: 0.9rem; border-top: 1px solid var(--border-soft); }
    .plan-cta { width: 100%; }
  `,
})
export class PlansPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly plans = MEMBERSHIP_PLANS;
}

@Component({
  selector: 'app-roadmap-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <a routerLink="/plans">{{ i18n.t('nav.plans') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">Roadmap</span></nav>
        <span class="eyebrow">Public Product Roadmap</span>
        <h1>{{ i18n.t('pages.roadmapTitle') }}</h1>
        <p class="lead">
          What’s coming next for the apps on keshavsingh.in, AnimStudio AI videos, bilingual channel launches, and community tournaments.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <ol class="timeline">
          @for (m of milestones; track m.quarter) {
            <li class="tl-item" [class.shipped]="m.status === 'Shipped'" [class.progress]="m.status === 'In Progress'">
              <span class="tl-dot" aria-hidden="true">
                @if (m.status === 'Shipped') { <app-icon name="check" [size]="14" /> }
              </span>
              <article class="card tl-card">
                <div class="meta">
                  <span class="badge quarter">{{ m.quarter }}</span>
                  <span class="badge"
                    [class.badge-success]="m.status === 'Shipped'"
                    [class.badge-accent]="m.status === 'In Progress'">
                    {{ m.status }}
                  </span>
                  <span class="badge">{{ m.area }}</span>
                </div>
                <h2>{{ m.title }}</h2>
                <p class="muted">{{ m.details }}</p>
              </article>
            </li>
          }
        </ol>
        <div class="callout suggest-box">
          <div>
            <strong>Have a feature request or bug report?</strong>
            Suggest new Panchang calculators, 3D comedy archetypes, or Pratiyogita school tools directly via our feedback channel.
          </div>
          <a routerLink="/contact" class="btn btn-primary btn-sm">Suggest a Feature</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .meta { display: flex; flex-wrap: wrap; gap: 0.45rem; margin-bottom: 0.65rem; }
    h2 { margin: 0 0 0.45rem; font-size: 1.2rem; }
    .muted { color: var(--text-muted); margin: 0; }
    .timeline { list-style: none; margin: 0 auto; padding: 0; max-width: 860px; position: relative; display: grid; gap: 1rem; }
    .timeline::before { content: ''; position: absolute; left: 0.8rem; top: 0.5rem; bottom: 0.5rem; width: 2px; background: var(--border-soft); }
    .tl-item { position: relative; padding-left: 2.6rem; }
    .tl-dot { position: absolute; left: 0.15rem; top: 1.35rem; width: 1.35rem; height: 1.35rem; border-radius: 50%; display: grid; place-items: center; background: var(--surface); border: 2px solid var(--border); color: var(--on-primary); }
    .tl-item.shipped .tl-dot { background: var(--success); border-color: var(--success); }
    .tl-item.progress .tl-dot { border-color: var(--accent); box-shadow: 0 0 0 4px var(--accent-soft); }
    .tl-item.shipped .tl-card { border-left: 3px solid var(--success); }
    .tl-item.progress .tl-card { border-left: 3px solid var(--accent); }
    .quarter { font-weight: 700; color: var(--text); }
    .suggest-box { margin: 2rem auto 0; max-width: 860px; display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
    @media (max-width: 520px) { .suggest-box .btn { width: 100%; } }
  `,
})
export class RoadmapPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly milestones = ROADMAP_MILESTONES;
}

@Component({
  selector: 'app-interact-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">Interact</span></nav>
        <span class="eyebrow">Community &amp; Collaboration</span>
        <h1>{{ i18n.t('pages.interactTitle') }}</h1>
        <p class="lead">
          Every way to connect with Keshav Singh and his apps safely—from live quiz participation and YouTube channels to direct messages.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="grid-3">
          <article class="card">
            <span class="badge badge-accent">Live Community</span>
            <h2>YouTube Livestream Quizzes</h2>
            <p class="muted">Join live events on &#64;keshavsinghworld, &#64;OmkarShivBhakti, or &#64;KESHAV-ANIM-FF and verify quiz claims safely on Pratiyogita without exposing private tokens.</p>
            <a href="https://pratiyogita.keshavsingh.in/winners" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Visit Quiz Winners &#8599;</a>
          </article>

          <article class="card">
            <span class="badge badge-accent">Watch &amp; Comment</span>
            <h2>YouTube Channels</h2>
            <p class="muted">Watch Pauranik kathas and Panchang explainers, 3D comedy Shorts, and behind-the-scenes app updates, and share your thoughts in the comments.</p>
            <a routerLink="/creators" class="btn btn-outline btn-sm">See the Channels &rarr;</a>
          </article>

          <article class="card">
            <span class="badge badge-accent">Direct Inquiry</span>
            <h2>Creator Membership &amp; Collaborations</h2>
            <p class="muted">Send partnership inquiries, request approved SSO studio access, or share feedback directly to our central Admin inbox.</p>
            <a routerLink="/contact" class="btn btn-primary btn-sm">Message Directly &rarr;</a>
          </article>
        </div>
      </div>
    </section>
  `,
  styles: `
    h2 { margin: 0.65rem 0 0.45rem; font-size: 1.2rem; }
    .muted { color: var(--text-muted); margin-bottom: 1.15rem; }
  `,
})
export class InteractPageComponent {
  readonly i18n = inject(I18nHubService);
}
