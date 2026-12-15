import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ECOSYSTEM_APPS, EcosystemAppDetail } from '../../data/apps.catalog';
import { localizeApp } from '../../data/apps.catalog.hi';
import { CREATOR_CHANNELS, HUB_TOOLS } from '../../data/creators-plans.catalog';
import { APP_VISUALS, TOOL_VISUALS, VisualIdentity, gradientOf, visualOf } from '../../data/visuals';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent, IconName } from '../../ui/icon.component';
import { BirthTithiComponent } from '../../ui/widgets/birth-tithi.component';
import { EarningsSliderComponent } from '../../ui/widgets/earnings-slider.component';
import { FestivalQuizComponent } from '../../ui/widgets/festival-quiz.component';
import { LatestVideosComponent } from '../../ui/widgets/latest-videos.component';
import { PanchangTodayComponent } from '../../ui/widgets/panchang-today.component';

type Audience = EcosystemAppDetail['audience'];

const AUDIENCES: { id: Audience; icon: IconName; key: string }[] = [
  { id: 'Families', icon: 'heart', key: 'audience.families' },
  { id: 'Students & Schools', icon: 'trophy', key: 'audience.students' },
  { id: 'Creators', icon: 'film', key: 'audience.creators' },
];

const TRUST_ITEMS: { key: string; icon: IconName; route: string }[] = [
  { key: 'noSell', icon: 'shield', route: '/privacy-policy' },
  { key: 'passkey', icon: 'lock', route: '/security' },
  { key: 'cookies', icon: 'cookie', route: '/cookie-policy' },
  { key: 'human', icon: 'mail', route: '/contact' },
];

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, IconComponent, PanchangTodayComponent, BirthTithiComponent, EarningsSliderComponent, FestivalQuizComponent, LatestVideosComponent],
  template: `
    <!-- Hero: who I am and who the apps are for -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow"><app-icon name="sparkles" [size]="14" /> {{ i18n.t('home.hero.badge') }}</span>
          <p class="hello">{{ i18n.t('home.hero.hello') }}</p>
          <h1>
            {{ i18n.t('home.hero.title') }}
            <span class="gradient-text">{{ i18n.t('home.hero.titleAccent') }}</span>
          </h1>
          <p class="lead">{{ i18n.t('home.hero.lead') }}</p>
          <div class="cta-row">
            <a routerLink="/apps" class="btn btn-primary"><app-icon name="sparkles" [size]="17" /> {{ i18n.t('home.hero.ctaApps') }}</a>
            <a href="#today" class="btn btn-outline"><app-icon name="calendar" [size]="17" /> {{ i18n.t('home.hero.ctaToday') }}</a>
          </div>
          <ul class="ticks">
            @for (tick of ['tick1', 'tick2', 'tick3']; track tick) {
              <li><app-icon name="check" [size]="15" [stroke]="2.4" /> {{ i18n.t('home.hero.' + tick) }}</li>
            }
          </ul>
        </div>

        <nav class="orbit" [attr.aria-label]="i18n.t('footer.websites')">
          @for (app of orbitApps; track app.slug; let i = $index) {
            <a [routerLink]="['/apps', app.slug]" class="orbit-tile" [title]="i18n.t('items.apps.' + app.slug + '.name', app.name)">
              <span class="icon-chip lg" [style.background]="gradient(appVisual(app.slug))">
                <app-icon [name]="appVisual(app.slug).icon" [size]="26" />
              </span>
              <span class="orbit-name">{{ i18n.t('items.apps.' + app.slug + '.name', app.name) }}</span>
            </a>
            @if (i === 3) {
              <a routerLink="/about" class="orbit-core" [attr.aria-label]="i18n.t('pages.aboutTitle')">
                <img src="assets/k.png" width="72" height="72" alt="" />
              </a>
            }
          }
        </nav>
      </div>
    </section>

    <section class="container stats" [attr.aria-label]="i18n.t('home.stats.label')">
      @for (s of stats; track s.key) {
        <a [routerLink]="s.route" class="stat">
          <span class="stat-ico"><app-icon [name]="s.icon" [size]="20" /></span>
          <strong>{{ i18n.num(s.value) }}</strong>
          <span>{{ i18n.t('home.stats.' + s.key) }}</span>
        </a>
      }
    </section>

    <!-- Live Panchang -->
    <section class="section" id="today">
      <div class="container today-grid">
        <div class="section-copy">
          <span class="eyebrow">{{ i18n.t('home.today.eyebrow') }}</span>
          <h2>{{ i18n.t('home.today.title') }}</h2>
          <p>{{ i18n.t('home.today.sub') }}</p>
          <ul class="mini-list">
            <li><app-icon name="moon" [size]="16" /> {{ i18n.t('home.today.li1') }}</li>
            <li><app-icon name="sun" [size]="16" /> {{ i18n.t('home.today.li2') }}</li>
            <li><app-icon name="clock" [size]="16" /> {{ i18n.t('home.today.li3') }}</li>
          </ul>
        </div>
        <app-panchang-today />
      </div>
    </section>

    <!-- Apps by audience -->
    <section class="section alt-band">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">{{ i18n.t('home.apps.eyebrow') }}</span>
            <h2>{{ i18n.t('home.apps.title') }}</h2>
            <p>{{ i18n.t('home.apps.sub') }}</p>
          </div>
          <a routerLink="/apps" class="btn btn-outline btn-sm">{{ i18n.t('sections.compareApps') }} <app-icon name="arrow" [size]="15" /></a>
        </div>
        <div class="aud-tabs" role="tablist" [attr.aria-label]="i18n.t('home.apps.whoAreYou')" (keydown)="onAudienceKey($event)">
          @for (a of audiences; track a.id; let i = $index) {
            <button type="button" role="tab" class="aud-tab" [id]="'aud-tab-' + i" aria-controls="aud-panel"
              [class.active]="audience() === a.id" [attr.aria-selected]="audience() === a.id"
              [attr.tabindex]="audience() === a.id ? 0 : -1" (click)="audience.set(a.id)">
              <app-icon [name]="a.icon" [size]="18" /> {{ i18n.t(a.key) }}
            </button>
          }
        </div>
        <div class="grid-3 app-grid" role="tabpanel" id="aud-panel" [attr.aria-labelledby]="'aud-tab-' + audienceIndex()">
          @for (app of audienceApps(); track app.slug) {
            <article class="card card-interactive app-card">
              <div class="app-banner" [style.background]="gradient(appVisual(app.slug))">
                <app-icon [name]="appVisual(app.slug).icon" [size]="34" [stroke]="1.5" />
              </div>
              <div class="app-body">
                <h3><a [routerLink]="['/apps', app.slug]">{{ i18n.t('items.apps.' + app.slug + '.name', app.name) }}</a></h3>
                <p class="muted">{{ i18n.t('items.apps.' + app.slug + '.shortTagline', app.shortTagline) }}</p>
                <ul class="hl">
                  @for (h of app.highlights; track $index) {
                    <li><app-icon name="check" [size]="14" [stroke]="2.4" /> {{ h }}</li>
                  }
                </ul>
                <div class="row">
                  @if (app.url.startsWith('http')) {
                    <a [href]="app.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ i18n.t('common.open') }} <app-icon name="external" [size]="14" /></a>
                  }
                  <a [routerLink]="['/apps', app.slug]" class="btn btn-outline btn-sm">{{ i18n.t('common.learnMore') }}</a>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Interactive widgets -->
    <section class="section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">{{ i18n.t('home.play.eyebrow') }}</span>
            <h2>{{ i18n.t('home.play.title') }}</h2>
            <p>{{ i18n.t('home.play.sub') }}</p>
          </div>
        </div>
        <div class="grid-3 play-grid">
          <app-birth-tithi />
          <app-festival-quiz />
          <app-earnings-slider />
        </div>
        <div class="tool-strip">
          @for (tool of tools; track tool.slug) {
            <a [routerLink]="['/tools', tool.slug]" class="tool-chip">
              <span class="icon-chip sm" [style.background]="gradient(toolVisual(tool.slug))"><app-icon [name]="toolVisual(tool.slug).icon" [size]="16" /></span>
              {{ i18n.t('items.tools.' + tool.slug + '.title', tool.title) }}
            </a>
          }
        </div>
      </div>
    </section>

    <!-- Learn -->
    <section class="section-tight">
      <div class="container learn-grid">
        <a routerLink="/panchang-guide" class="card card-interactive learn" style="--g1:#ea580c;--g2:#db2777">
          <span class="learn-ico"><app-icon name="moon" [size]="28" /></span>
          <span class="eyebrow">{{ i18n.t('home.learn.guideEyebrow') }}</span>
          <h3>{{ i18n.t('nav.panchangGuide') }}</h3>
          <p>{{ i18n.t('home.learn.guideText') }}</p>
          <span class="tile-go">{{ i18n.t('home.learn.guideGo') }} <app-icon name="arrow" [size]="15" /></span>
        </a>
        <a routerLink="/festivals" class="card card-interactive learn" style="--g1:#7c3aed;--g2:#2563eb">
          <span class="learn-ico"><app-icon name="calendar" [size]="28" /></span>
          <span class="eyebrow">{{ i18n.t('home.learn.festEyebrow') }}</span>
          <h3>{{ i18n.t('home.learn.festTitle') }}</h3>
          <p>{{ i18n.t('home.learn.festText') }}</p>
          <span class="tile-go">{{ i18n.t('home.learn.festGo') }} <app-icon name="arrow" [size]="15" /></span>
        </a>
      </div>
    </section>

    <!-- Latest videos -->
    <section class="section alt-band">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="eyebrow">{{ i18n.t('home.videos.eyebrow') }}</span>
            <h2>{{ i18n.t('home.videos.title') }}</h2>
            <p>{{ i18n.t('home.videos.sub') }}</p>
          </div>
          <a routerLink="/creators" class="btn btn-outline btn-sm">{{ i18n.t('common.viewAll') }} <app-icon name="arrow" [size]="15" /></a>
        </div>
        <app-latest-videos />
        <div class="channel-row">
          @for (ch of channels; track ch.key) {
            <a [href]="ch.url" target="_blank" rel="noopener noreferrer" class="btn btn-sm yt-btn"><app-icon name="youtube" [size]="16" /> {{ ch.name }}</a>
          }
        </div>
      </div>
    </section>

    <!-- My story -->
    <section class="section">
      <div class="container">
        <div class="story">
          <div class="story-intro">
            <span class="eyebrow">{{ i18n.t('home.story.eyebrow') }}</span>
            <h2>{{ i18n.t('home.story.title') }}</h2>
            <p>{{ i18n.t('home.story.p1') }}</p>
            <a routerLink="/about" class="btn btn-outline btn-sm">{{ i18n.t('home.story.more') }} <app-icon name="arrow" [size]="15" /></a>
          </div>
          <ol class="timeline">
            @for (step of storySteps; track step.key) {
              <li>
                <span class="tl-ico" [style.background]="gradient(step.visual)"><app-icon [name]="step.visual.icon" [size]="20" /></span>
                <div>
                  <h3>{{ i18n.t('home.story.' + step.key + '.t') }}</h3>
                  <p>{{ i18n.t('home.story.' + step.key + '.d') }}</p>
                </div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>

    <!-- Trust -->
    <section class="section-tight">
      <div class="container">
        <h2 class="center-title">{{ i18n.t('home.trust.title') }}</h2>
        <div class="grid-4">
          @for (t of trust; track t.key) {
            <a [routerLink]="t.route" class="trust-item">
              <span class="trust-ico"><app-icon [name]="t.icon" [size]="22" /></span>
              <strong>{{ i18n.t('home.trust.' + t.key + '.t') }}</strong>
              <span>{{ i18n.t('home.trust.' + t.key + '.d') }}</span>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>{{ i18n.t('home.cta.title') }}</h2>
            <p>{{ i18n.t('home.cta.sub') }}</p>
          </div>
          <div class="cta-row">
            <a routerLink="/contact" class="btn cta-primary"><app-icon name="mail" [size]="17" /> {{ i18n.t('home.cta.button') }}</a>
            <a routerLink="/about" class="btn cta-ghost">{{ i18n.t('nav.about') }} <app-icon name="arrow" [size]="15" /></a>
          </div>
        </div>
        <p class="disclosure-note">{{ i18n.t('common.editorialDisclosure') }}</p>
      </div>
    </section>
  `,
  styles: `
    .hero { position: relative; overflow: hidden; padding-block: clamp(2.5rem, 7vw, 4.75rem) clamp(2rem, 5vw, 3.25rem);
      background: radial-gradient(50rem 28rem at 90% -10%, var(--hero-glow-1), transparent 60%), radial-gradient(40rem 24rem at -10% 110%, var(--hero-glow-2), transparent 60%), var(--surface); border-bottom: 1px solid var(--border-soft); }
    .hero-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: clamp(2rem, 5vw, 3.5rem); align-items: center; }
    .hello { margin: 1rem 0 0; font-size: 1.1rem; font-weight: 700; color: var(--primary); }
    .hero h1 { font-size: var(--fs-display); margin: 0.35rem 0 0.9rem; letter-spacing: -0.035em; line-height: 1.06; }
    .hero h1 .gradient-text { display: block; }
    .hero .cta-row { margin-top: 1.6rem; }
    .ticks { list-style: none; padding: 0; margin: 1.4rem 0 0; display: flex; flex-wrap: wrap; gap: 0.5rem 1.2rem; font-size: 0.88rem; color: var(--text-muted); font-weight: 500; }
    .ticks li { display: inline-flex; align-items: center; gap: 0.35rem; }
    .ticks app-icon { color: var(--success); }
    .orbit { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(0.6rem, 1.6vw, 1rem); max-width: 460px; justify-self: center; width: 100%; }
    .orbit-tile, .orbit-core { min-width: 0; aspect-ratio: 1; border-radius: 22px; background: var(--surface); border: 1px solid var(--border-soft); box-shadow: var(--shadow-md); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.5rem; padding: 0.5rem; color: var(--text); text-decoration: none !important; transition: transform 160ms ease, border-color 160ms ease; }
    .orbit-tile:hover { border-color: var(--primary); transform: translateY(-4px); }
    .orbit-name { font-size: 0.72rem; font-weight: 600; color: var(--text-muted); text-align: center; line-height: 1.2; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    .orbit-core { background: linear-gradient(135deg, var(--primary), var(--accent)); border: 0; box-shadow: var(--shadow-lg); }
    .orbit-core img { width: 62%; height: auto; border-radius: 16px; background: #fff; padding: 6px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 0.75rem; margin-top: clamp(-2rem, -3vw, -1.25rem); position: relative; z-index: 1; }
    .stat { display: grid; grid-template-columns: auto 1fr; grid-template-rows: auto auto; column-gap: 0.75rem; align-items: center; padding: 0.95rem 1.1rem; background: var(--surface); border: 1px solid var(--border-soft); border-radius: var(--radius); box-shadow: var(--shadow-md); color: var(--text); text-decoration: none !important; }
    .stat { transition: border-color 140ms ease, transform 140ms ease; }
    .stat:hover { border-color: var(--primary); transform: translateY(-2px); }
    .stat-ico { grid-row: span 2; width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; background: var(--primary-soft); color: var(--primary); }
    .stat strong { font-size: 1.5rem; line-height: 1; letter-spacing: -0.02em; }
    .stat span:last-child { font-size: 0.8rem; color: var(--text-muted); }
    .today-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
    .today-grid > app-panchang-today { grid-column: span 2; min-width: 0; }
    @media (max-width: 760px) { .today-grid > app-panchang-today { grid-column: auto; } }
    .section-copy h2 { font-size: var(--fs-h2); margin: 0.4rem 0 0.6rem; }
    .section-copy p { color: var(--text-muted); }
    .mini-list { list-style: none; padding: 0; margin: 1rem 0 0; display: grid; gap: 0.55rem; }
    .mini-list li { display: flex; gap: 0.5rem; align-items: center; }
    .mini-list app-icon { color: var(--primary); }
    .aud-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.25rem; }
    .aud-tab { display: inline-flex; align-items: center; gap: 0.45rem; padding: 0.6rem 1rem; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text-muted); font: inherit; font-weight: 700; cursor: pointer; }
    .aud-tab { transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }
    .aud-tab:hover { border-color: var(--primary); color: var(--primary); background: var(--primary-soft); }
    .aud-tab.active { background: var(--primary); border-color: var(--primary); color: var(--on-primary); }
    .app-card { display: flex; flex-direction: column; padding: 0; overflow: hidden; }
    .app-banner { height: 88px; display: grid; place-items: center; color: #fff; }
    .app-body { display: flex; flex-direction: column; gap: 0.6rem; padding: 1rem 1.15rem 1.15rem; flex: 1; }
    .app-body h3 { margin: 0; font-size: 1.1rem; }
    .app-body h3 a { color: var(--text); }
    .muted { color: var(--text-muted); margin: 0; }
    .hl { list-style: none; padding: 0; margin: 0; display: grid; gap: 0.35rem; font-size: 0.86rem; }
    .hl li { display: flex; gap: 0.4rem; align-items: flex-start; }
    .hl app-icon { color: var(--success); flex-shrink: 0; margin-top: 0.15rem; }
    .row { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: auto; }
    .play-grid { align-items: start; }
    .tool-strip { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.25rem; }
    .tool-chip { display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.4rem 0.8rem 0.4rem 0.4rem; border-radius: 999px; border: 1px solid var(--border-soft); background: var(--surface); color: var(--text); font-size: 0.86rem; font-weight: 600; text-decoration: none !important; }
    .tool-chip { transition: border-color 140ms ease, transform 140ms ease; }
    .tool-chip:hover { border-color: var(--primary); transform: translateY(-1px); }
    .learn-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 1rem; }
    .learn { position: relative; overflow: hidden; display: grid; gap: 0.4rem; color: var(--text); text-decoration: none !important; padding-top: 1.4rem; }
    .learn::before { content: ''; position: absolute; inset: 0 0 auto 0; height: 5px; background: linear-gradient(90deg, var(--g1), var(--g2)); }
    .learn .eyebrow { justify-self: start; }
    .learn h3 { margin: 0; font-size: 1.25rem; }
    .learn p { margin: 0; color: var(--text-muted); }
    .learn-ico { width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; color: #fff; background: linear-gradient(135deg, var(--g1), var(--g2)); }
    .channel-row { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.25rem; }
    .yt-btn { background: #dc2626; color: #fff; }
    .yt-btn:hover { background: #b91c1c; }
    .story { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: clamp(1.5rem, 4vw, 3rem); align-items: start; }
    .story-intro h2 { font-size: var(--fs-h2); margin: 0.4rem 0 0.6rem; }
    .story-intro p { color: var(--text-muted); }
    .timeline { list-style: none; padding: 0; margin: 0; display: grid; gap: 1.1rem; position: relative; }
    .timeline::before { content: ''; position: absolute; left: 21px; top: 8px; bottom: 8px; width: 2px; background: var(--border); }
    .timeline li { display: flex; gap: 1rem; position: relative; }
    .tl-ico { flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; color: #fff; box-shadow: 0 0 0 4px var(--surface); }
    .timeline h3 { margin: 0.2rem 0 0.25rem; font-size: 1.05rem; }
    .timeline p { margin: 0; color: var(--text-muted); font-size: 0.92rem; }
    .center-title { text-align: center; font-size: var(--fs-h2); margin: clamp(1rem, 3vw, 1.75rem) 0 clamp(1.1rem, 3vw, 1.6rem); }
    .trust-item { display: grid; justify-items: center; text-align: center; gap: 0.35rem; padding: 1.2rem 1rem; border-radius: var(--radius); color: var(--text); text-decoration: none !important; }
    .trust-item:hover { background: var(--surface); box-shadow: var(--shadow-sm); }
    .trust-ico { width: 48px; height: 48px; border-radius: 50%; display: grid; place-items: center; background: var(--success-soft); color: var(--success); margin-bottom: 0.25rem; }
    .trust-item span:last-child { font-size: 0.86rem; color: var(--text-muted); }
    .cta-band { display: flex; justify-content: space-between; align-items: center; gap: 1.5rem; flex-wrap: wrap; padding: clamp(1.5rem, 4vw, 2.5rem); border-radius: var(--radius-lg); color: #fff; background: radial-gradient(30rem 14rem at 100% 0%, rgba(255, 255, 255, 0.18), transparent 60%), linear-gradient(120deg, #1d4ed8, #6d28d9 60%, #db2777); box-shadow: var(--shadow-lg); }
    .cta-band h2 { margin: 0 0 0.35rem; font-size: var(--fs-h2); }
    .cta-band p { margin: 0; opacity: 0.88; }
    .cta-primary { background: #fff; color: #1e1b4b; }
    .cta-ghost { color: #fff; border-color: rgba(255, 255, 255, 0.45); background: transparent; }
    .disclosure-note { margin: 1.25rem 0 0; font-size: 0.78rem; color: var(--text-subtle); text-align: center; }
  `,
})
export class HomePageComponent {
  readonly i18n = inject(I18nHubService);
  readonly tools = HUB_TOOLS;
  readonly channels = CREATOR_CHANNELS;
  readonly trust = TRUST_ITEMS;
  readonly audiences = AUDIENCES;
  readonly gradient = gradientOf;
  readonly orbitApps = ECOSYSTEM_APPS.filter((a) => a.audience !== 'About Me').slice(0, 8);

  readonly audience = signal<Audience>('Families');
  readonly audienceApps = computed(() =>
    ECOSYSTEM_APPS.filter((a) => a.audience === this.audience()).map((a) => localizeApp(a, this.i18n.locale())),
  );
  readonly audienceIndex = computed(() => Math.max(0, AUDIENCES.findIndex((a) => a.id === this.audience())));

  /** WAI-ARIA tabs: arrow keys, Home and End move between audiences and keep focus on the active tab. */
  onAudienceKey(event: KeyboardEvent): void {
    const last = AUDIENCES.length - 1;
    const current = this.audienceIndex();
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = current === last ? 0 : current + 1;
        break;
      case 'ArrowLeft':
        next = current === 0 ? last : current - 1;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = last;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.audience.set(AUDIENCES[next].id);
    const tabs = (event.currentTarget as HTMLElement | null)?.querySelectorAll<HTMLElement>('[role="tab"]');
    tabs?.[next]?.focus();
  }

  readonly storySteps: { key: string; visual: VisualIdentity }[] = [
    { key: 'home', visual: { icon: 'heart', from: '#ea580c', to: '#f59e0b' } },
    { key: 'community', visual: { icon: 'trophy', from: '#0891b2', to: '#2563eb' } },
    { key: 'youtube', visual: { icon: 'youtube', from: '#dc2626', to: '#db2777' } },
  ];

  readonly stats: { key: string; value: number; icon: IconName; route: string }[] = [
    { key: 'apps', value: ECOSYSTEM_APPS.filter((a) => a.audience !== 'About Me').length, icon: 'sparkles', route: '/apps' },
    { key: 'tools', value: HUB_TOOLS.length, icon: 'calculator', route: '/tools' },
    { key: 'channels', value: CREATOR_CHANNELS.length, icon: 'youtube', route: '/creators' },
    { key: 'langs', value: 2, icon: 'globe', route: '/about' },
  ];

  appVisual(slug: string): VisualIdentity {
    return visualOf(APP_VISUALS, slug);
  }

  toolVisual(slug: string): VisualIdentity {
    return visualOf(TOOL_VISUALS, slug);
  }
}
