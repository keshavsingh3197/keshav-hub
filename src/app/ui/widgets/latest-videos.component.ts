import { Component, OnInit, inject, signal } from '@angular/core';
import { CREATOR_CHANNELS } from '../../data/creators-plans.catalog';
import { localizeChannel } from '../../data/creators-plans.catalog.hi';
import { EcosystemApiService, LiveVideoRecord } from '../../services/ecosystem-api.service';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent } from '../icon.component';

/** Only YouTube thumbnails and watch links are rendered from the API response. */
const YT_ID = /^[A-Za-z0-9_-]{6,20}$/;

@Component({
  selector: 'app-latest-videos',
  standalone: true,
  imports: [IconComponent],
  template: `
    @if (videos().length) {
      <div class="grid fade-in">
        @for (v of videos(); track v.videoId) {
          <a class="card card-interactive vid" [href]="'https://www.youtube.com/watch?v=' + v.videoId" target="_blank" rel="noopener noreferrer">
            <span class="thumb">
              <img [src]="'https://i.ytimg.com/vi/' + v.videoId + '/hqdefault.jpg'" [alt]="''" loading="lazy" width="480" height="360" />
              <span class="play" aria-hidden="true"><app-icon name="play" [size]="22" /></span>
            </span>
            <span class="meta">
              <strong class="clamp-2">{{ v.title }}</strong>
              <small>{{ v.channelName }}</small>
            </span>
            <span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span>
          </a>
        }
      </div>
    } @else {
      <div class="grid channels">
        @for (ch of channels; track ch.key) {
          <a class="card card-interactive ch" [href]="ch.url" target="_blank" rel="noopener noreferrer">
            <app-icon name="youtube" [size]="26" />
            <strong>{{ ch.name }}</strong>
            <small>{{ ch.handle }} · {{ niche(ch) }}</small>
            <span class="visually-hidden">{{ i18n.t('ui.opensNewTab') }}</span>
          </a>
        }
      </div>
    }
  `,
  styles: `
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); gap: 1rem; }
    .vid { padding: 0; overflow: hidden; display: flex; flex-direction: column; color: var(--text); text-decoration: none !important; }
    .thumb { position: relative; aspect-ratio: 16 / 9; overflow: hidden; background: var(--surface-muted); }
    .thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .play { position: absolute; inset: auto 0.6rem 0.6rem auto; width: 40px; height: 40px; border-radius: 50%; background: #dc2626; color: #fff; display: grid; place-items: center; }
    .meta { padding: 0.75rem 0.9rem 0.9rem; display: grid; gap: 0.3rem; }
    .meta strong { font-size: 0.92rem; line-height: 1.35; }
    .meta small { color: var(--text-muted); font-size: 0.8rem; }
    .thumb img { transition: transform 240ms ease; }
    .vid:hover .thumb img { transform: scale(1.04); }
    .fade-in { animation: fade-in 260ms ease both; }
    @keyframes fade-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
    .ch { display: grid; gap: 0.35rem; color: var(--text); text-decoration: none !important; }
    .ch app-icon { color: #dc2626; }
    .ch small { color: var(--text-muted); }
  `,
})
export class LatestVideosComponent implements OnInit {
  private readonly api = inject(EcosystemApiService);
  readonly channels = CREATOR_CHANNELS;
  readonly i18n = inject(I18nHubService);
  readonly videos = signal<LiveVideoRecord[]>([]);

  niche(ch: (typeof CREATOR_CHANNELS)[number]): string {
    return localizeChannel(ch, this.i18n.locale()).niche;
  }

  ngOnInit(): void {
    // The prerendered page shows the channel cards; live videos replace them once loaded.
    this.api.searchVideos({ limit: 8 }).subscribe({
      next: (res) => {
        this.videos.set(res.items.filter((v) => YT_ID.test(v.videoId) && typeof v.title === 'string').slice(0, 4));
      },
      // Any failure keeps the channel cards.
      error: () => this.videos.set([]),
    });
  }
}
