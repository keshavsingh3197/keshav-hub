import { Component, ElementRef, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EcosystemApiService } from '../../services/ecosystem-api.service';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent, IconName } from '../../ui/icon.component';

const ABOUT_FACTS: { icon: IconName; value: string; label: string }[] = [
  { icon: 'heart', value: '7 apps', label: 'Built for families, students & creators' },
  { icon: 'calculator', value: '4 free calculators', label: 'Creator earnings & Panchang helpers' },
  { icon: 'youtube', value: '3 YouTube channels', label: 'Kathas, 3D comedy & behind-the-scenes' },
  { icon: 'globe', value: 'English & Hindi', label: 'The site speaks both languages' },
];

const ABOUT_APPS: { name: string; link: string; external: boolean; text: string }[] = [
  { name: 'Hindu Panchang & Sanskriti Hub', link: 'https://panchang.keshavsingh.in', external: true, text: 'Daily Tithi, Nakshatra, Rahu Kaal, Shubh Muhurat and fasting dates for your own city.' },
  { name: 'Ghar Ledger', link: 'https://ghar.keshavsingh.in', external: true, text: 'A calm, ad-free household book for milk, newspaper, water cans and maid attendance, so month-end settling is easy.' },
  { name: 'FamSphere', link: '/apps/famsphere', external: false, text: 'An ad-free family companion for your phone: step counts, Image-to-PDF and private family sharing.' },
  { name: 'Pratiyogita', link: 'https://pratiyogita.keshavsingh.in', external: true, text: 'Fair scoreboards for school olympiads, local sports tournaments and YouTube livestream quizzes.' },
  { name: 'AnimStudio AI', link: 'https://studio.keshavsingh.in', external: true, text: 'A video studio for storytellers making katha reels and 3D comedy Shorts in Hindi and English.' },
  { name: 'SocialPulse Analytics', link: 'https://social.keshavsingh.in', external: true, text: 'Helps independent creators understand why some videos take off, so they can make more of what works.' },
  { name: 'Portfolio & CV', link: 'https://portfolio.keshavsingh.in', external: true, text: 'Keshav’s professional profile, projects and resume.' },
];

const ABOUT_CHANNELS: { name: string; handle: string; url: string; text: string }[] = [
  { name: 'Omkar Shiv Bhakti', handle: '@OmkarShivBhakti', url: 'https://www.youtube.com/@OmkarShivBhakti', text: 'Pauranik kathas, daily Panchang explainers, Aaj Ka Itihaas and 3D devotional stories for families.' },
  { name: 'KESHAV-ANIM-FF', handle: '@KESHAV-ANIM-FF', url: 'https://www.youtube.com/@KESHAV-ANIM-FF', text: 'Original 3D animated comedy Shorts and character skits.' },
  { name: 'Keshav Singh World', handle: '@keshavsinghworld', url: 'https://www.youtube.com/@keshavsinghworld', text: 'Product launches and behind-the-scenes looks at how the apps get built.' },
];

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="page-header">
      <div class="container about-head">
        <img src="assets/k.png" width="88" height="88" alt="keshavsingh.in logo" class="about-avatar" />
        <div>
          <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.about') }}</span></nav>
          <h1>{{ i18n.t('pages.aboutTitle') }}</h1>
          <p class="lead">Hi, I’m Keshav Singh — a software architect and digital creator who builds free, simple apps for families, students, schools and Indian creators.</p>
        </div>
      </div>
    </section>

    <section class="container facts" aria-label="Quick facts">
      @for (f of facts; track f.label) {
        <div class="fact">
          <span class="icon-chip sm fact-chip"><app-icon [name]="f.icon" [size]="17" /></span>
          <div><strong>{{ f.value }}</strong><span>{{ f.label }}</span></div>
        </div>
      }
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Who I am</h2>
        <p>
          I studied Computer Science (B.Tech, Jaipur Engineering College &amp; Research Centre) and work as a software architect.
          Outside my day job, keshavsingh.in is my personal home on the web: the place where I share the apps I build, my YouTube channels, and a way to reach me.
        </p>
        <!-- TODO(Keshav): add a short personal note in your own words (where you grew up / live now, family, what you enjoy outside work) and, if you like, a real photo instead of the logo. -->

        <h2>Why I build these apps</h2>
        <p>
          I build for my family, my community and fellow Indian creators. Each app is built around a small, everyday need — checking the day’s Tithi and Rahu Kaal before a puja,
          settling the milk and newspaper bills at month-end without a paper diary, running a fair quiz or school competition, or helping a creator
          understand their channel. I build each app to solve that one need simply, keep it free to use, and keep private family data away from ads.
        </p>
        <!-- TODO(Keshav): add the real story behind one or two apps (for example, who at home first asked for Ghar Ledger or the Panchang). -->

        <h2>What each app helps you do</h2>
        <ul>
          @for (a of apps; track a.name) {
            <li>
              @if (a.external) {
                <a [href]="a.link" target="_blank" rel="noopener noreferrer"><strong>{{ a.name }}</strong></a>
              } @else {
                <a [routerLink]="a.link"><strong>{{ a.name }}</strong></a>
              }
              — {{ a.text }}
            </li>
          }
        </ul>
        <p>
          There are also four <a routerLink="/tools">free calculators</a> that run right in your browser: a YouTube earnings estimator, a Shorts pacing planner,
          a Vikram Samvat &amp; Rahu Kaal calculator, and a Tithi &amp; Nakshatra explorer.
        </p>

        <h2>My YouTube channels</h2>
        <ul>
          @for (c of channels; track c.handle) {
            <li><a [href]="c.url" target="_blank" rel="noopener noreferrer"><strong>{{ c.name }}</strong> ({{ c.handle }})</a> — {{ c.text }}</li>
          }
        </ul>

        <h2>Say hello</h2>
        <p>
          Whether you have a question about an app, an idea for a new feature, found something that isn’t working, or want to collaborate on a
          competition or video, write to me through the <a routerLink="/contact">contact page</a> or at
          <a href="mailto:keshavsingh4522@gmail.com">keshavsingh4522&#64;gmail.com</a>. You can also find me on
          <a href="https://www.linkedin.com/in/keshavsingh3197/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.
        </p>

        <div class="cta-row about-cta">
          <a routerLink="/apps" class="btn btn-primary btn-sm">Explore the Apps</a>
          <a routerLink="/tools" class="btn btn-outline btn-sm">Try the Free Calculators</a>
          <a routerLink="/contact" class="btn btn-outline btn-sm">Contact Keshav</a>
          <a href="https://portfolio.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Portfolio &amp; CV <app-icon name="external" [size]="14" /></a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about-head { display: flex; align-items: center; gap: clamp(1rem, 3vw, 1.75rem); flex-wrap: wrap; }
    .about-head > div { flex: 1; min-width: 260px; }
    .about-avatar { width: clamp(64px, 12vw, 96px); height: auto; border-radius: 24px; box-shadow: var(--shadow-lg); background: #fff; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr)); gap: 0.75rem; margin-top: 1.5rem; }
    .fact { display: flex; align-items: center; gap: 0.7rem; padding: 0.85rem 1rem; background: var(--surface); border: 1px solid var(--border-soft); border-radius: var(--radius); }
    .fact strong { display: block; font-size: 0.94rem; }
    .fact span:last-child { font-size: 0.8rem; color: var(--text-muted); }
    .fact-chip { background: linear-gradient(135deg, var(--primary), var(--accent)); }
    .about-cta { margin-top: 1.5rem; }
  `,
})
export class AboutPageComponent {
  readonly i18n = inject(I18nHubService);
  readonly facts = ABOUT_FACTS;
  readonly apps = ABOUT_APPS;
  readonly channels = ABOUT_CHANNELS;
}

/** Subject values are the exact strings the Admin Contact Inbox already receives; labels are localized. */
const CONTACT_TOPICS: { id: string; icon: IconName; subject: string }[] = [
  { id: 'general', icon: 'mail', subject: 'General Ecosystem Inquiry' },
  { id: 'membership', icon: 'user', subject: 'Creator Studio & SSO Membership Request' },
  { id: 'sponsor', icon: 'trophy', subject: 'Sponsorship / Pratiyogita Collaboration' },
  { id: 'bug', icon: 'bolt', subject: 'Technical Bug Report / Feature Suggestion' },
  { id: 'privacy', icon: 'shield', subject: 'Privacy / Data Deletion Request' },
];

const CONTACT_CHANNELS: { icon: IconName; label: string; value: string; url: string }[] = [
  { icon: 'mail', label: 'Email', value: 'keshavsingh4522@gmail.com', url: 'mailto:keshavsingh4522@gmail.com' },
  { icon: 'linkedin', label: 'LinkedIn', value: 'in/keshavsingh3197', url: 'https://www.linkedin.com/in/keshavsingh3197/' },
  { icon: 'github', label: 'GitHub', value: 'keshavsingh3197', url: 'https://github.com/keshavsingh3197' },
  { icon: 'youtube', label: 'YouTube', value: '@keshavsinghworld', url: 'https://www.youtube.com/@keshavsinghworld' },
];

export const CONTACT_LIMITS = { name: 80, email: 254, messageMin: 10, messageMax: 4000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Client-side pre-check only (the contact API validates again server-side). */
export function isValidContact(name: string, email: string, message: string): boolean {
  const n = name.trim();
  const e = email.trim();
  const m = message.trim();
  return (
    n.length > 0 &&
    n.length <= CONTACT_LIMITS.name &&
    e.length <= CONTACT_LIMITS.email &&
    EMAIL_PATTERN.test(e) &&
    m.length >= CONTACT_LIMITS.messageMin &&
    m.length <= CONTACT_LIMITS.messageMax
  );
}

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.contact') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('contact.eyebrow') }}</span>
        <h1>{{ i18n.t('pages.contactTitle') }}</h1>
        <p class="lead">{{ i18n.t('contact.lead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container contact-grid">
        <form class="card form-grid" (ngSubmit)="submit()" novalidate>
          <fieldset class="topics">
            <legend>{{ i18n.t('contact.topicLabel') }}</legend>
            <div class="topic-row">
              @for (t of topics; track t.id) {
                <button type="button" class="topic" [class.active]="topicId() === t.id" [attr.aria-pressed]="topicId() === t.id" (click)="topicId.set(t.id)">
                  <app-icon [name]="t.icon" [size]="16" /> {{ i18n.t('contact.topics.' + t.id) }}
                </button>
              }
            </div>
          </fieldset>

          <div class="two-col">
            <div class="field">
              <label for="c-name">{{ i18n.t('contact.name') }}</label>
              <input id="c-name" name="name" required class="input" autocomplete="name" [attr.maxlength]="limits.name"
                [attr.aria-invalid]="attempted() && !nameOk()" [ngModel]="name()" (ngModelChange)="name.set($event)" />
            </div>
            <div class="field">
              <label for="c-email">{{ i18n.t('contact.email') }}</label>
              <input id="c-email" name="email" type="email" required class="input" autocomplete="email" inputmode="email" [attr.maxlength]="limits.email"
                [attr.aria-invalid]="attempted() && !emailOk()" [ngModel]="email()" (ngModelChange)="email.set($event)" />
            </div>
          </div>
          <div class="field">
            <label for="c-msg">{{ i18n.t('contact.message') }}</label>
            <textarea id="c-msg" name="message" rows="5" required class="textarea" [attr.minlength]="limits.messageMin" [attr.maxlength]="limits.messageMax"
              [attr.aria-invalid]="attempted() && !messageOk()" aria-describedby="c-msg-count"
              [ngModel]="message()" (ngModelChange)="message.set($event)"></textarea>
            <small id="c-msg-count" class="counter" [class.near]="message().length > limits.messageMax * 0.9"
              [class.short]="attempted() && !messageOk()">{{ message().length }} / {{ limits.messageMax }}</small>
          </div>

          <button type="submit" class="btn btn-primary send" [disabled]="submitting()" [attr.aria-busy]="submitting()">
            <app-icon name="mail" [size]="17" /> {{ submitting() ? i18n.t('contact.sending') : i18n.t('contact.send') }}
          </button>

          <div aria-live="polite">
            @if (statusKind()) {
              <div class="callout status-msg" [attr.role]="statusKind() === 'ok' ? 'status' : 'alert'"
                [class.callout-success]="statusKind() === 'ok'" [class.callout-danger]="statusKind() !== 'ok'">
                <app-icon [name]="statusKind() === 'ok' ? 'check' : 'shield'" [size]="18" />
                <span>{{ i18n.t('contact.' + statusKind()) }}</span>
              </div>
            }
          </div>
          <p class="note"><app-icon name="lock" [size]="14" /> {{ i18n.t('contact.privacyNote') }}</p>
        </form>

        <aside>
          <h2 class="aside-title">{{ i18n.t('contact.elsewhere') }}</h2>
          <div class="channels">
            @for (c of channels; track c.url) {
              <a [href]="c.url" class="card card-interactive channel" [attr.target]="c.url.startsWith('http') ? '_blank' : null" rel="noopener noreferrer">
                <span class="icon-chip sm ch-chip"><app-icon [name]="c.icon" [size]="17" /></span>
                <span><strong>{{ c.label }}</strong><small>{{ c.value }}</small></span>
              </a>
            }
          </div>
          <div class="callout aside-links">
            <a routerLink="/privacy-policy">{{ i18n.t('footer.privacy') }}</a> &middot;
            <a routerLink="/data-deletion">{{ i18n.t('footer.dataDeletion') }}</a> &middot;
            <a routerLink="/security">{{ i18n.t('nav.security') }}</a>
          </div>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .contact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: clamp(1rem, 3vw, 1.75rem); align-items: start; }
    .contact-grid > form { grid-column: span 2; }
    @media (max-width: 760px) { .contact-grid > form { grid-column: auto; } }
    .topics { border: 0; padding: 0; margin: 0; }
    .topics legend { font-size: 0.86rem; font-weight: 600; margin-bottom: 0.55rem; }
    .topic-row { display: flex; flex-wrap: wrap; gap: 0.45rem; }
    .topic { display: inline-flex; align-items: center; gap: 0.4rem; font: inherit; font-size: 0.86rem; font-weight: 600; padding: 0.48rem 0.85rem; border-radius: 999px; border: 1px solid var(--border); background: var(--surface); color: var(--text-muted); cursor: pointer; }
    .topic.active { background: var(--primary); border-color: var(--primary); color: var(--on-primary); }
    .two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 1rem; }
    .topic { transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease; }
    .topic:hover:not(.active) { border-color: var(--primary); color: var(--primary); }
    .counter { align-self: flex-end; font-size: 0.75rem; color: var(--text-subtle); font-variant-numeric: tabular-nums; }
    .counter.near { color: var(--warn); font-weight: 600; }
    .counter.short { color: var(--danger); font-weight: 600; }
    .send { justify-self: start; min-width: 10rem; }
    .status-msg { display: flex; align-items: flex-start; gap: 0.6rem; font-size: 0.92rem; }
    .status-msg app-icon { flex-shrink: 0; margin-top: 0.1rem; }
    .callout-success app-icon { color: var(--success); }
    .callout-danger app-icon { color: var(--danger); }
    .note { display: flex; align-items: center; gap: 0.4rem; margin: 0; font-size: 0.8rem; color: var(--text-subtle); }
    .aside-title { font-size: 1.05rem; margin: 0 0 0.85rem; }
    .channels { display: grid; gap: 0.6rem; }
    .channel { display: flex; align-items: center; gap: 0.8rem; padding: 0.85rem 1rem; color: var(--text); text-decoration: none !important; }
    .channel strong { display: block; font-size: 0.92rem; }
    .channel small { color: var(--text-muted); font-size: 0.8rem; word-break: break-all; }
    .ch-chip { background: linear-gradient(135deg, var(--primary), var(--accent)); }
    .aside-links { margin-top: 1rem; font-size: 0.86rem; }
  `,
})
export class ContactPageComponent implements OnInit {
  private readonly api = inject(EcosystemApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly i18n = inject(I18nHubService);

  readonly topics = CONTACT_TOPICS;
  readonly channels = CONTACT_CHANNELS;
  readonly limits = CONTACT_LIMITS;

  readonly topicId = signal('general');
  readonly name = signal('');
  readonly email = signal('');
  readonly message = signal('');
  readonly submitting = signal(false);
  readonly statusKind = signal<'ok' | 'err' | 'invalid' | ''>('');
  /** Field highlighting only starts after the first submit attempt, so empty fields aren't red on load. */
  readonly attempted = signal(false);

  readonly nameOk = computed(() => isValidContact(this.name(), 'a@b.co', 'x'.repeat(CONTACT_LIMITS.messageMin)));
  readonly emailOk = computed(() => isValidContact('x', this.email(), 'x'.repeat(CONTACT_LIMITS.messageMin)));
  readonly messageOk = computed(() => isValidContact('x', 'a@b.co', this.message()));

  ngOnInit(): void {
    const topic = this.route.snapshot.queryParamMap.get('topic');
    if (topic && CONTACT_TOPICS.some((t) => t.id === topic)) {
      this.topicId.set(topic);
    }
  }

  submit(): void {
    if (this.submitting()) return;
    if (!isValidContact(this.name(), this.email(), this.message())) {
      this.attempted.set(true);
      this.statusKind.set('invalid');
      this.focusFirstInvalid();
      return;
    }
    const subject = (CONTACT_TOPICS.find((t) => t.id === this.topicId()) ?? CONTACT_TOPICS[0]).subject;

    this.submitting.set(true);
    this.statusKind.set('');
    this.api
      .submitContact({
        name: this.name().trim(),
        email: this.email().trim(),
        subject,
        message: `[Hub Contact] ${subject}\n\n${this.message().trim()}`,
      })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.attempted.set(false);
          this.statusKind.set('ok');
          this.message.set('');
        },
        error: () => {
          this.submitting.set(false);
          this.statusKind.set('err');
        },
      });
  }

  private focusFirstInvalid(): void {
    const id = !this.nameOk() ? 'c-name' : !this.emailOk() ? 'c-email' : !this.messageOk() ? 'c-msg' : null;
    if (id) this.host.nativeElement.querySelector<HTMLElement>('#' + id)?.focus();
  }
}
