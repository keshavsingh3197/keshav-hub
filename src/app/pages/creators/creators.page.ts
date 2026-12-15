import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CREATOR_CHANNELS, CURATED_VIDEOS } from '../../data/creators-plans.catalog';
import { localizeChannel, localizeVideo } from '../../data/creators-plans.catalog.hi';
import { EcosystemApiService, LiveVideoRecord } from '../../services/ecosystem-api.service';
import { I18nHubService } from '../../services/i18n-hub.service';

@Component({
  selector: 'app-creators-page',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb', 'Breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home', 'Home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.creators', 'Creators') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('sections.creatorsEyebrow') }}</span>
        <h1>{{ i18n.t('pages.creatorsTitle') }}</h1>
        <p class="lead">{{ i18n.t('pages.creatorsLead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2>{{ i18n.t('creatorsPage.channels') }}</h2>
        <div class="grid-3 channels-grid">
          @for (ch of channels(); track ch.key) {
            <article class="card">
              <div class="meta-line">
                <span class="badge badge-accent">{{ ch.handle }}</span>
                <span class="badge">{{ ch.scheduleCadence }}</span>
              </div>
              <h3>{{ ch.name }}</h3>
              <p class="muted">{{ ch.tagline }}</p>
              <p class="small"><strong>{{ i18n.t('creatorsPage.audience') }}</strong> {{ ch.audience }}</p>
              <ul>
                @for (s of ch.seriesList; track $index) {
                  <li>{{ s }}</li>
                }
              </ul>
              <a [href]="ch.url" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ i18n.t('creatorsPage.openYt') }}</a>
            </article>
          }
        </div>

        <div class="prose production-notes">
          <h2>{{ i18n.t('creatorsPage.prodTitle') }}</h2>
          <p>
            {{ i18n.t('creatorsPage.prodLead') }}
            <a routerLink="/apps/animstudio">AnimStudio AI</a> {{ i18n.t('creatorsPage.prodLeadEnd') }}
          </p>
          <ul>
            <li><strong>{{ i18n.t('creatorsPage.p1Label') }}</strong> {{ i18n.t('creatorsPage.p1') }}</li>
            <li><strong>{{ i18n.t('creatorsPage.p2Label') }}</strong> {{ i18n.t('creatorsPage.p2') }} <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">{{ i18n.t('creatorsPage.p2Link') }}</a>.</li>
            <li><strong>{{ i18n.t('creatorsPage.p3Label') }}</strong> {{ i18n.t('creatorsPage.p3') }}</li>
          </ul>
        </div>

        <div class="catalog-box card">
          <div class="catalog-head">
            <div>
              <h2>{{ i18n.t('creatorsPage.archive') }}</h2>
              <p class="muted">{{ i18n.t('creatorsPage.archiveSub') }}</p>
            </div>
            <div class="pill-bar" role="group" [attr.aria-label]="i18n.t('creatorsPage.formatFilter')">
              <button type="button" class="pill-btn" [class.active]="selectedFormat() === 'all'" [attr.aria-pressed]="selectedFormat() === 'all'" (click)="setFormat('all')">{{ i18n.t('creatorsPage.allFormats') }}</button>
              <button type="button" class="pill-btn" [class.active]="selectedFormat() === 'Short'" [attr.aria-pressed]="selectedFormat() === 'Short'" (click)="setFormat('Short')">{{ i18n.t('creatorsPage.shorts') }}</button>
              <button type="button" class="pill-btn" [class.active]="selectedFormat() === 'Video'" [attr.aria-pressed]="selectedFormat() === 'Video'" (click)="setFormat('Video')">{{ i18n.t('creatorsPage.fullVideos') }}</button>
            </div>
          </div>

          <div class="filter-bar">
            <label for="creator-video-q" class="visually-hidden">{{ i18n.t('creatorsPage.searchLabel') }}</label>
            <input id="creator-video-q" type="search" class="input"
              [placeholder]="i18n.t('creatorsPage.searchPlaceholder')"
              [ngModel]="query()" (ngModelChange)="onSearch($event)" />
          </div>

          @if (liveVideos().length > 0) {
            <div class="grid-3 video-grid">
              @for (v of liveVideos(); track v.id) {
                <article class="card video-card">
                  <span class="badge">{{ v.channelHandle || v.channelName }} &middot; {{ formatLabel(v.format) }}</span>
                  <h3>{{ v.title }}</h3>
                  <p class="muted small">{{ v.description }}</p>
                  <a [href]="v.url" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">{{ i18n.t('creatorsPage.watch') }}</a>
                </article>
              }
            </div>
          } @else {
            <div class="grid-2 video-grid">
              @for (v of filteredFallbackVideos(); track v.id) {
                <article class="card video-card">
                  <div class="meta-line">
                    <span class="badge badge-accent">{{ v.channelHandle }}</span>
                    <span class="badge">{{ formatLabel(v.format) }} &middot; {{ i18n.t(v.language === 'English' ? 'creatorsPage.langEn' : 'creatorsPage.langHi') }}</span>
                  </div>
                  <h3>{{ v.title }}</h3>
                  <p class="muted small">{{ v.summary }}</p>
                  <a [href]="v.url" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">{{ i18n.tp('creatorsPage.openChannel', { name: v.channelName }) }}</a>
                </article>
              }
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .channels-grid { margin-top: 1rem; margin-bottom: 2.5rem; }
    .meta-line { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.5rem; }
    .muted { color: var(--text-muted); }
    .small { font-size: 0.9rem; }
    .production-notes { margin-bottom: 2.5rem; }
    .catalog-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1rem; }
    .catalog-head h2 { margin: 0 0 0.25rem; }
    .filter-bar { margin-bottom: 1.25rem; max-width: 460px; }
    .video-grid { margin-top: 0.5rem; }
    .video-card h3 { margin: 0.55rem 0 0.45rem; font-size: 1.05rem; }
  `,
})
export class CreatorsPageComponent implements OnInit {
  private readonly api = inject(EcosystemApiService);
  readonly i18n = inject(I18nHubService);

  readonly channels = computed(() => CREATOR_CHANNELS.map((c) => localizeChannel(c, this.i18n.locale())));
  readonly query = signal('');
  readonly selectedFormat = signal<'all' | 'Short' | 'Video'>('all');
  readonly liveVideos = signal<LiveVideoRecord[]>([]);

  readonly filteredFallbackVideos = computed(() => {
    const q = this.query().trim().toLowerCase();
    const fmt = this.selectedFormat();
    return CURATED_VIDEOS.filter((v) => {
      if (fmt !== 'all' && v.format !== fmt) return false;
      if (!q) return true;
      return [v, localizeVideo(v, 'hi')]
        .map((x) => `${x.title} ${x.channelName} ${x.niche} ${x.summary}`)
        .join(' ')
        .toLowerCase()
        .includes(q);
    }).map((v) => localizeVideo(v, this.i18n.locale()));
  });

  formatLabel(format: string): string {
    return format === 'Short' ? this.i18n.t('creatorsPage.formatShort') : format === 'Video' ? this.i18n.t('creatorsPage.formatVideo') : format;
  }

  ngOnInit(): void {
    this.fetchVideos();
  }

  onSearch(val: string): void {
    this.query.set(val);
    this.fetchVideos();
  }

  setFormat(fmt: 'all' | 'Short' | 'Video'): void {
    this.selectedFormat.set(fmt);
    this.fetchVideos();
  }

  private fetchVideos(): void {
    this.api
      .searchVideos({ q: this.query(), format: this.selectedFormat(), limit: 9 })
      .subscribe((res) => this.liveVideos.set(res.items));
  }
}
