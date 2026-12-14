import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Component, OnInit, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  EcosystemApiService,
  LiveEcosystemStatusReport,
  LiveServiceStatus,
} from '../../services/ecosystem-api.service';

@Component({
  selector: 'app-status-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="status-hero">
      <div class="container">
        <p class="eyebrow">LIVE INFRASTRUCTURE TELEMETRY</p>
        <h1>Keshav Ecosystem System Status</h1>
        <p class="lead">
          Real-time availability and response latency across all public web applications and Google Cloud Run
          backend APIs under <code>*.keshavsingh.in</code>.
        </p>

        <div aria-live="polite">
        @if (loading() && !report()) {
          <div class="banner loading" role="status">
            <span class="pulse-dot checking" aria-hidden="true"></span>
            <strong>Checking live service health…</strong>
          </div>
        } @else if (error() && !report()) {
          <div class="banner outage" role="alert">
            <div class="banner-main">
              <span class="pulse-dot" aria-hidden="true"></span>
              <div>
                <strong>Status Monitor Unreachable</strong>
                <p>{{ error() }}</p>
              </div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" (click)="load(true)">Retry</button>
          </div>
        } @else if (report(); as r) {
          <div
            class="banner"
            [class.operational]="r.overallStatus === 'operational'"
            [class.degraded]="r.overallStatus === 'degraded'"
            [class.outage]="r.overallStatus === 'outage'"
          >
            <div class="banner-main">
              <span class="pulse-dot" aria-hidden="true"></span>
              <div>
                <strong>{{ overallTitle(r) }}</strong>
                <p>
                  {{ r.healthyCount }} of {{ r.totalCount }} services operational · Last checked
                  <time [attr.datetime]="r.checkedAtUtc">{{ r.checkedAtUtc | date: 'medium' }}</time>
                </p>
              </div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" [disabled]="loading()" [attr.aria-busy]="loading()" (click)="load(true)">
              {{ loading() ? 'Refreshing…' : 'Refresh' }}
            </button>
          </div>
        }
        </div>
      </div>
    </section>

    @if (loading() && !report()) {
      <section class="container status-body" aria-hidden="true">
        @for (g of [5, 6]; track g) {
          <div class="group-card">
            <div class="group-head"><span class="skeleton sk-title"></span></div>
            <div class="service-list">
              @for (r of rows(g); track r) {
                <div class="service-row">
                  <div class="svc-info">
                    <span class="skeleton sk-dot"></span>
                    <span class="skeleton sk-line"></span>
                  </div>
                  <span class="skeleton sk-badge"></span>
                </div>
              }
            </div>
          </div>
        }
      </section>
    }

    @if (report(); as r) {
      <section class="container status-body">
        <div class="group-card">
          <div class="group-head">
            <h2>Backend APIs (Google Cloud Run · us-central1)</h2>
            <span>{{ backends().length }} services</span>
          </div>
          <div class="service-list">
            @for (svc of backends(); track svc.key) {
              <div class="service-row">
                <div class="svc-info">
                  <span class="dot" [class]="svc.status" aria-hidden="true"></span>
                  <div>
                    <strong>{{ svc.name }}</strong>
                    <a [href]="svc.url" target="_blank" rel="noopener noreferrer" class="svc-url">{{ svc.url }}</a>
                  </div>
                </div>
                <div class="svc-meta">
                  @if (svc.note) {
                    <span class="note">{{ svc.note }}</span>
                  }
                  @if (svc.latencyMs !== null) {
                    <span class="latency">{{ svc.latencyMs }} ms</span>
                  }
                  <span class="status-badge" [class]="svc.status">
                    {{ statusLabel(svc) }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="group-card">
          <div class="group-head">
            <h2>Frontend Web Applications</h2>
            <span>{{ frontends().length }} apps</span>
          </div>
          <div class="service-list">
            @for (svc of frontends(); track svc.key) {
              <div class="service-row">
                <div class="svc-info">
                  <span class="dot" [class]="svc.status" aria-hidden="true"></span>
                  <div>
                    <strong>{{ svc.name }}</strong>
                    <a [href]="svc.url" target="_blank" rel="noopener noreferrer" class="svc-url">{{ svc.url }}</a>
                  </div>
                </div>
                <div class="svc-meta">
                  @if (svc.latencyMs !== null) {
                    <span class="latency">{{ svc.latencyMs }} ms</span>
                  }
                  <span class="status-badge" [class]="svc.status">
                    {{ statusLabel(svc) }}
                  </span>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="status-notes">
          <h3>How Health Checks Work</h3>
          <p>
            Status probes are executed server-side by the central identity hub (<code>id.keshavsingh.in/api/status</code>)
            and cached for 60 seconds so public monitoring stays fast without triggering unnecessary cold starts.
            Services marked <strong>Degraded</strong> responded slowly (often due to a serverless cold start) or returned
            a non-5xx status, while <strong>Operational</strong> indicates an active HTTP response within normal latency.
          </p>
          <p>
            Need to inspect platform architecture or report an issue? Visit
            <a routerLink="/apps">Ecosystem Architecture</a> or <a routerLink="/contact">Contact Support</a>.
          </p>
        </div>
      </section>
    }
  `,
  styles: `
    .status-hero { padding-block: clamp(2rem, 5vw, 3rem) clamp(1.5rem, 4vw, 1.75rem); border-bottom: 1px solid var(--border-soft);
      background: radial-gradient(60rem 20rem at 100% -20%, var(--hero-glow-1), transparent 60%), var(--surface); }
    .status-hero .eyebrow { margin: 0 0 0.75rem; }
    h1 { margin: 0 0 0.5rem; font-size: var(--fs-h1); }
    .status-hero .lead { margin: 0 0 1.5rem; }
    .banner { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 1rem 1.25rem; border-radius: var(--radius); border: 1px solid var(--border); background: var(--surface-alt); flex-wrap: wrap; }
    .banner.loading { justify-content: flex-start; gap: 0.75rem; }
    .banner.operational { border-color: color-mix(in srgb, var(--success) 55%, transparent); background: var(--success-soft); }
    .banner.degraded { border-color: color-mix(in srgb, var(--warn) 55%, transparent); background: var(--warn-soft); }
    .banner.outage { border-color: color-mix(in srgb, var(--danger) 55%, transparent); background: var(--danger-soft); }
    .banner-main { display: flex; align-items: center; gap: 0.85rem; min-width: 0; }
    .banner-main p { margin: 0.2rem 0 0; font-size: 0.88rem; color: var(--text-muted); }
    .pulse-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--success); flex: none; box-shadow: 0 0 0 4px var(--success-soft); }
    .banner.degraded .pulse-dot { background: var(--warn); box-shadow: 0 0 0 4px var(--warn-soft); }
    .banner.outage .pulse-dot { background: var(--danger); box-shadow: 0 0 0 4px var(--danger-soft); }
    .pulse-dot.checking { background: var(--primary); box-shadow: 0 0 0 4px var(--primary-soft); animation: status-pulse 1.4s ease-in-out infinite; }
    @keyframes status-pulse { 50% { opacity: 0.35; } }
    .status-body { padding-block: 2rem 3.5rem; display: grid; gap: 1.5rem; }
    .group-card { border: 1px solid var(--border-soft); border-radius: var(--radius); background: var(--surface); box-shadow: var(--shadow-sm); overflow: hidden; }
    .group-head { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; flex-wrap: wrap; padding: 0.9rem 1.2rem; border-bottom: 1px solid var(--border-soft); background: var(--surface-alt); }
    .group-head h2 { margin: 0; font-size: 1.05rem; }
    .group-head span { font-size: 0.82rem; color: var(--text-subtle); }
    .service-list { display: grid; }
    .service-row { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem 1rem; padding: 0.85rem 1.2rem; border-bottom: 1px solid var(--border-soft); flex-wrap: wrap; }
    .service-row:last-child { border-bottom: none; }
    .service-row:hover { background: color-mix(in srgb, var(--surface-alt) 60%, transparent); }
    .svc-info { display: flex; align-items: center; gap: 0.75rem; min-width: 0; }
    .svc-info > div { min-width: 0; }
    .svc-info strong { display: block; font-size: 0.95rem; }
    .svc-url { display: block; font-size: 0.8rem; color: var(--text-subtle); overflow-wrap: anywhere; }
    .svc-url:hover { color: var(--primary); }
    .dot { width: 10px; height: 10px; border-radius: 50%; flex: none; background: var(--text-subtle); }
    .dot.operational { background: var(--success); }
    .dot.degraded { background: var(--warn); }
    .dot.down { background: var(--danger); }
    .svc-meta { display: flex; align-items: center; gap: 0.65rem; flex-wrap: wrap; }
    .latency, .note { font-size: 0.8rem; color: var(--text-muted); font-variant-numeric: tabular-nums; }
    .status-badge { font-size: 0.76rem; font-weight: 700; padding: 0.22rem 0.6rem; border-radius: 999px; background: var(--surface-alt); color: var(--text-muted); }
    .status-badge.operational { background: var(--success-soft); color: var(--success); }
    .status-badge.degraded { background: var(--warn-soft); color: var(--warn); }
    .status-badge.down { background: var(--danger-soft); color: var(--danger); }
    .status-notes { padding: 1.1rem 1.25rem; border-radius: var(--radius); border: 1px solid var(--border-soft); background: var(--surface-alt); }
    .status-notes h3 { margin: 0 0 0.45rem; font-size: 1rem; }
    .status-notes p { margin: 0 0 0.5rem; font-size: 0.9rem; color: var(--text-muted); }
    .status-notes p:last-child { margin-bottom: 0; }
    .sk-title { display: block; width: 14rem; max-width: 60%; height: 1.1rem; }
    .sk-dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
    .sk-line { display: block; width: clamp(9rem, 30vw, 16rem); height: 2.1rem; }
    .sk-badge { display: block; width: 6.5rem; height: 1.4rem; border-radius: 999px; }
  `,
})
export class StatusPageComponent implements OnInit {
  private readonly api = inject(EcosystemApiService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly report = signal<LiveEcosystemStatusReport | null>(null);
  readonly loading = signal(false);
  readonly error = signal('');

  readonly backends = computed(() =>
    (this.report()?.services ?? []).filter((s) => s.category === 'backend'),
  );
  readonly frontends = computed(() =>
    (this.report()?.services ?? []).filter((s) => s.category === 'frontend'),
  );

  /** Placeholder row keys for the loading skeleton. */
  rows(count: number): number[] {
    return Array.from({ length: count }, (_, i) => i);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.load(false);
    }
  }

  load(refresh: boolean): void {
    this.loading.set(true);
    this.error.set('');
    this.api.getEcosystemStatus(refresh).subscribe({
      next: (r) => {
        this.report.set(r);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Could not reach id.keshavsingh.in/api/status right now.');
      },
    });
  }

  overallTitle(r: LiveEcosystemStatusReport): string {
    if (r.overallStatus === 'operational') return 'All Systems Operational';
    if (r.overallStatus === 'degraded') return 'Partial Service Degradation';
    return 'Service Outage Detected';
  }

  statusLabel(svc: LiveServiceStatus): string {
    if (svc.status === 'operational') return svc.httpStatus ? `Operational (${svc.httpStatus})` : 'Operational';
    if (svc.status === 'degraded') return svc.httpStatus ? `Degraded (${svc.httpStatus})` : 'Degraded';
    return svc.httpStatus ? `Down (${svc.httpStatus})` : 'Down';
  }
}
