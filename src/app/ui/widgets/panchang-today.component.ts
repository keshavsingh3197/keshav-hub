import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ChoghadiyaSlot, DEFAULT_CITIES, LivePanchang, PanchangCity, PanchangLiveService } from '../../services/panchang-live.service';
import { IconComponent } from '../icon.component';

const CITY_KEY = 'ks_hub_panchang_city';

/** Parses "06:59 AM" into minutes after midnight. */
function toMinutes(t: string): number | null {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(t.trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === 'PM') h += 12;
  return h * 60 + Number(m[2]);
}

@Component({
  selector: 'app-panchang-today',
  standalone: true,
  imports: [FormsModule, RouterLink, IconComponent],
  template: `
    <div class="pt card">
      <div class="pt-head">
        <div>
          <span class="eyebrow"><span class="live-dot" aria-hidden="true"></span> Live from my Panchang app</span>
          <h3>{{ data()?.formattedDate || "Today's Panchang" }}</h3>
        </div>
        <label class="city">
          <span class="visually-hidden">City</span>
          <select class="input" [ngModel]="city()" (ngModelChange)="setCity($event)">
            @for (c of cities(); track c.id) {
              <option [value]="c.name">{{ c.name }}</option>
            }
          </select>
        </label>
      </div>

      @if (loading()) {
        <div class="skeleton-grid" role="status" aria-busy="true" aria-label="Loading today's Panchang">
          @for (i of [1, 2, 3, 4]; track i) { <div class="sk"></div> }
        </div>
        <p class="muted small">Waking up the Panchang server, this can take a few seconds the first time…</p>
      } @else if (data(); as p) {
        <div class="hero-row">
          <div class="ring" [style.--pct]="(p.tithiPercentElapsedAtSunrise ?? 0) + '%'" aria-hidden="true">
            <app-icon name="moon" [size]="30" />
          </div>
          <div>
            <p class="big">{{ p.tithi }}</p>
            <p class="muted">{{ p.paksha }} · {{ p.monthPurnimanta }} · Vikram Samvat {{ p.vikramSamvat }}</p>
            <p class="muted small">{{ p.tithiEndTime }}</p>
          </div>
        </div>

        <div class="facts">
          <div class="fact"><app-icon name="sparkles" [size]="18" /><span>Nakshatra</span><strong>{{ p.nakshatra }}</strong><small>{{ p.nakshatraEndTime }}</small></div>
          <div class="fact"><app-icon name="sun" [size]="18" /><span>Sunrise · Sunset</span><strong>{{ p.sunrise }} · {{ p.sunset }}</strong></div>
          <div class="fact warn"><app-icon name="clock" [size]="18" /><span>Rahu Kaal (avoid)</span><strong>{{ p.rahuKaal }}</strong></div>
          <div class="fact good"><app-icon name="check" [size]="18" /><span>Abhijit Muhurat</span><strong>{{ p.abhijitMuhurat }}</strong></div>
        </div>

        @if (p.dayChoghadiya.length) {
          <div class="chog">
            <div class="chog-label"><strong>Day Choghadiya</strong><span class="muted small">green = good time to start things</span></div>
            <div class="chog-bar" role="list">
              @for (s of p.dayChoghadiya; track s.timeRange; let i = $index) {
                <div role="listitem" class="seg" [class.good]="isGood(s)" [class.now]="i === nowIndex()"
                  [title]="s.name + ' · ' + s.timeRange" [attr.aria-label]="s.name + ', ' + s.timeRange">
                  <span>{{ shortName(s) }}</span>
                </div>
              }
            </div>
            @if (nowIndex() >= 0) {
              <p class="small muted">Right now: <strong>{{ p.dayChoghadiya[nowIndex()].name }}</strong> ({{ p.dayChoghadiya[nowIndex()].timeRange }})</p>
            }
          </div>
        }

        @if (p.dailySanskritSutra) {
          <blockquote class="sutra">
            <p lang="sa">{{ p.dailySanskritSutra }}</p>
            @if (p.dailySutraMeaning) { <footer>{{ p.dailySutraMeaning }}</footer> }
          </blockquote>
        }
      } @else {
        <div class="pt-error" role="status">
          <span class="err-ico" aria-hidden="true"><app-icon name="moon" [size]="20" /></span>
          <p class="muted">Couldn't reach the Panchang server just now. You can open it directly below.</p>
          <button type="button" class="btn btn-outline btn-sm" (click)="retry()">Try again</button>
        </div>
      }

      <div class="links">
        <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          Full Panchang, festivals &amp; Rashifal <app-icon name="external" [size]="14" />
        </a>
        <a routerLink="/panchang-guide" class="btn btn-outline btn-sm">What do these mean?</a>
      </div>
    </div>
  `,
  styles: `
    .pt { display: grid; gap: 1.1rem; }
    .pt-head { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.75rem; }
    .pt-head h3 { margin: 0.35rem 0 0; font-size: 1.25rem; }
    .city { flex: 0 1 230px; min-width: 0; }
    .city select { width: 100%; }
    .live-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--success); display: inline-block; animation: pulse 1.6s infinite; }
    @keyframes pulse { 50% { opacity: 0.35; } }
    .hero-row { display: flex; gap: 1rem; align-items: center; }
    .ring { flex-shrink: 0; width: 76px; height: 76px; border-radius: 50%; display: grid; place-items: center; color: var(--primary);
      background: radial-gradient(closest-side, var(--surface) 78%, transparent 80%), conic-gradient(var(--primary) var(--pct), var(--surface-muted) 0); }
    .big { font-size: 1.45rem; font-weight: 800; margin: 0; letter-spacing: -0.01em; }
    .muted { color: var(--text-muted); margin: 0.15rem 0 0; }
    .small { font-size: 0.82rem; }
    .facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 0.6rem; }
    .fact { display: grid; gap: 0.15rem; padding: 0.75rem; border-radius: 12px; background: var(--surface-alt); border: 1px solid var(--border-soft); }
    .fact app-icon { color: var(--primary); }
    .fact span { font-size: 0.74rem; text-transform: uppercase; letter-spacing: 0.04em; color: var(--text-subtle); font-weight: 700; }
    .fact strong { font-size: 0.98rem; }
    .fact small { font-size: 0.76rem; color: var(--text-muted); }
    .fact.warn app-icon { color: var(--warn); }
    .fact.good app-icon { color: var(--success); }
    .chog { display: grid; gap: 0.45rem; }
    .chog-label { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem; font-size: 0.9rem; }
    .chog-bar { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 3px; }
    .seg { height: 38px; border-radius: 8px; display: grid; place-items: center; font-size: 0.68rem; font-weight: 700; color: #fff; background: #dc2626; opacity: 0.85; overflow: hidden; }
    .seg.good { background: #16a34a; }
    .seg.now { outline: 3px solid var(--text); outline-offset: 1px; opacity: 1; }
    .seg span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 0 2px; }
    .sutra { margin: 0; padding: 0.85rem 1rem; border-left: 4px solid var(--accent); background: var(--surface-alt); border-radius: 0 12px 12px 0; }
    .sutra p { margin: 0; font-weight: 600; }
    .sutra footer { margin-top: 0.3rem; font-size: 0.85rem; color: var(--text-muted); }
    .skeleton-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 170px), 1fr)); gap: 0.6rem; }
    .sk { height: 72px; border-radius: 12px; background: linear-gradient(90deg, var(--surface-alt), var(--surface-muted), var(--surface-alt)); background-size: 200% 100%; animation: sh 1.2s infinite; }
    @keyframes sh { to { background-position: -200% 0; } }
    .links { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .pt-error { display: flex; align-items: center; gap: 0.75rem; flex-wrap: wrap; padding: 0.85rem 1rem; border-radius: 12px; border: 1px dashed var(--border); background: var(--surface-alt); }
    .pt-error p { flex: 1 1 220px; margin: 0; }
    .err-ico { width: 38px; height: 38px; border-radius: 50%; display: grid; place-items: center; background: var(--warn-soft); color: var(--warn); flex-shrink: 0; }
    .seg { transition: opacity 140ms ease; }
    .seg:hover { opacity: 1; }
  `,
})
export class PanchangTodayComponent implements OnInit {
  private readonly api = inject(PanchangLiveService);
  readonly cities = signal<PanchangCity[]>(DEFAULT_CITIES);
  readonly city = signal(DEFAULT_CITIES[0].name);
  readonly data = signal<LivePanchang | null>(null);
  readonly loading = signal(true);
  private readonly nowMinutes = signal(-1);

  readonly nowIndex = computed(() => {
    const p = this.data();
    const now = this.nowMinutes();
    if (!p || now < 0) return -1;
    return p.dayChoghadiya.findIndex((s) => {
      const [a, b] = s.timeRange.split('-').map((x) => toMinutes(x));
      return a !== null && b !== null && now >= a && now < b;
    });
  });

  ngOnInit(): void {
    try {
      const saved = localStorage.getItem(CITY_KEY);
      if (saved && saved.length < 80) this.city.set(saved);
    } catch {
      // Storage blocked: keep the default city.
    }
    // Only highlight "now" when the visitor's clock is on Indian time, which the city timings use.
    if (typeof Date !== 'undefined' && new Date().getTimezoneOffset() === -330) {
      const d = new Date();
      this.nowMinutes.set(d.getHours() * 60 + d.getMinutes());
    }
    this.api.cities().subscribe((list) => {
      this.cities.set(list);
      if (!list.some((c) => c.name === this.city())) this.city.set(list[0].name);
      this.load();
    });
  }

  setCity(name: string): void {
    if (!this.cities().some((c) => c.name === name)) return;
    this.city.set(name);
    try {
      localStorage.setItem(CITY_KEY, name);
    } catch {
      // Storage blocked: the choice just won't be remembered.
    }
    this.load();
  }

  retry(): void {
    this.load();
  }

  isGood(s: ChoghadiyaSlot): boolean {
    return /shubh/i.test(s.type) && !/ashubh/i.test(s.type);
  }

  shortName(s: ChoghadiyaSlot): string {
    return s.name.split(' ')[0];
  }

  private load(): void {
    this.loading.set(true);
    this.api.daily(this.city()).subscribe((p) => {
      this.data.set(p);
      this.loading.set(false);
    });
  }
}
