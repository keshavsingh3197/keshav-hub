import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ADHIK_EKADASHIS,
  EKADASHIS,
  EKADASHI_EXPLAINER,
  FESTIVAL_CATEGORIES,
  FESTIVALS,
  FestivalCategory,
  HINDU_MONTHS,
} from '../../data/festivals.catalog';
import { SeoHubService } from '../../services/seo-hub.service';
import { IconComponent } from '../../ui/icon.component';

type CategoryFilter = 'All' | FestivalCategory;

@Component({
  selector: 'app-festivals-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">Festivals</span></nav>
        <span class="eyebrow">Hindu calendar guide</span>
        <h1>Hindu festivals through the year</h1>
        <p class="lead">
          A month-by-month guide to the major festivals, vrats and Ekadashis: which tithi each one falls on, what it
          celebrates, and how families usually keep it.
        </p>
      </div>
    </section>

    <section class="section-tight">
      <div class="container prose">
        <h2>Why the dates move every year</h2>
        <p>
          Hindu festivals follow the lunar calendar, not the Gregorian one on your wall. Each lunar month runs from one new
          moon or full moon to the next and is divided into thirty tithis, or lunar days. A festival is tied to a tithi, such
          as “the eighth day of the dark fortnight of Bhadrapada”, so its Gregorian date shifts from year to year. Twelve lunar
          months add up to about 354 days, roughly 11 days shorter than the solar year, which is why Diwali can land in late
          October one year and mid-November another.
        </p>
        <p>
          To stop the festivals drifting out of their seasons, the calendar adds an extra month, Adhik Maas (also called
          Purushottam Maas), roughly once every three years. After an Adhik Maas, festivals jump later by about a month and then
          start creeping earlier again. A tithi can also begin at any hour, so whether a festival falls on a given day depends
          on which tithi is running at the moment that matters for it: sunrise for most, midnight for Janmashtami, moonrise for
          Karva Chauth, evening for Diwali’s Lakshmi puja. That is why the same festival can differ by a day between cities or
          between printed calendars.
        </p>
        <div class="note card">
          <app-icon name="book" [size]="18" />
          <p>
            <strong>A note on month names.</strong> North India mostly uses the <em>Purnimanta</em> system, where a month ends
            on the full moon; Maharashtra, Gujarat and much of the South use <em>Amanta</em>, where it ends on the new moon. The
            bright half (Shukla paksha) has the same name in both, but the dark half (Krishna paksha) is named one month later
            in Purnimanta. This guide uses Purnimanta names and notes the Amanta name where it matters, so Janmashtami appears
            under Bhadrapada even though Amanta calendars list it in Shravana. The festival day itself is the same.
          </p>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <h2>The year at a glance</h2>
        <p class="hint">Tap a month to see its festivals below.</p>
        <div class="wheel">
          @for (m of monthTiles; track m.index) {
            <button
              type="button"
              class="tile card card-interactive"
              [class.on]="selectedMonth() === m.index"
              [attr.aria-pressed]="selectedMonth() === m.index"
              (click)="toggleMonth(m.index)">
              <span class="tile-top">
                <span class="tile-num">{{ m.index + 1 }}</span>
                <span class="tile-ritu">{{ m.rituHindi }}</span>
              </span>
              <span class="tile-hi" lang="hi">{{ m.nameHindi }}</span>
              <span class="tile-en">{{ m.nameEnglish }}</span>
              <span class="tile-span"><app-icon name="calendar" [size]="13" /> {{ m.gregorianSpan }}</span>
              <span class="chips">
                @for (f of m.festivals; track f.slug) {
                  <span class="chip">{{ f.nameEnglish }}</span>
                } @empty {
                  <span class="chip chip-muted">Ekadashis &amp; Purnima</span>
                }
              </span>
            </button>
          }
        </div>

        <div class="filters">
          <div class="pill-bar" role="group" aria-label="Filter by month">
            <button type="button" class="pill-btn" [class.active]="selectedMonth() === null" [attr.aria-pressed]="selectedMonth() === null" (click)="selectedMonth.set(null)">
              All months
            </button>
            @if (selectedMonth() !== null) {
              <span class="badge">{{ months[selectedMonth()!].nameEnglish }}</span>
            }
          </div>
          <div class="pill-bar" role="group" aria-label="Filter by type">
            @for (c of categoryFilters; track c) {
              <button
                type="button"
                class="pill-btn"
                [class.active]="selectedCategory() === c"
                [attr.aria-pressed]="selectedCategory() === c"
                (click)="selectedCategory.set(c)">
                {{ c }}
              </button>
            }
          </div>
        </div>

        @if (selectedMonth() !== null) {
          <p class="month-note">
            <strong lang="hi">{{ months[selectedMonth()!].nameHindi }}</strong>
            · {{ months[selectedMonth()!].ritu }} · {{ months[selectedMonth()!].note }}
          </p>
        }
        <p class="count" aria-live="polite">Showing {{ filtered().length }} of {{ total }} festivals</p>

        <div class="fest-list">
          @for (f of filtered(); track f.slug) {
            <article class="card fest" [id]="f.slug">
              <header class="fest-head">
                <div>
                  <h3>{{ f.nameEnglish }}</h3>
                  <span class="fest-hi" lang="hi">{{ f.nameHindi }}</span>
                </div>
                <span class="badge">{{ f.category }}</span>
              </header>
              <dl class="facts">
                <div><dt><app-icon name="moon" [size]="14" /> Tithi</dt><dd>{{ f.tithiRule }}</dd></div>
                <div><dt><app-icon name="calendar" [size]="14" /> Usually</dt><dd>{{ f.usualWindow }}</dd></div>
              </dl>
              <h4>What it celebrates</h4>
              <p>{{ f.whatItCelebrates }}</p>
              <h4>How families observe it</h4>
              <p>{{ f.howFamiliesObserve }}</p>
              <p class="fast"><app-icon name="heart" [size]="14" /> {{ f.fastOrFeast }}</p>
              @if (f.regionalNote) {
                <p class="regional"><app-icon name="globe" [size]="14" /> {{ f.regionalNote }}</p>
              }
            </article>
          } @empty {
            <div class="empty-state">
              <span class="empty-ico" aria-hidden="true"><app-icon name="calendar" [size]="22" /></span>
              <p>No festivals of this type in this month. Try “All months” or another filter.</p>
              <button type="button" class="btn btn-outline btn-sm" (click)="selectedMonth.set(null); selectedCategory.set(categoryFilters[0])">Show all festivals</button>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 id="ekadashi">The 24 Ekadashis</h2>
        <div class="grid-2 eka">
          <div class="prose">
            @for (para of ekadashiExplainer; track $index) {
              <p>{{ para }}</p>
            }
            <p>
              In an Adhik Maas year the two extra Ekadashis are
              @for (a of adhikEkadashis; track a.nameEnglish; let last = $last) {
                <strong>{{ a.nameEnglish }}</strong> (<span lang="hi">{{ a.nameHindi }}</span>){{ last ? '.' : ' and ' }}
              }
            </p>
          </div>
          <div class="table-wrap" style="overflow-x:auto">
            <table class="eka-table">
              <thead>
                <tr><th>Ekadashi</th><th>हिंदी</th><th>Month</th><th>Paksha</th></tr>
              </thead>
              <tbody>
                @for (e of ekadashis; track e.nameEnglish) {
                  <tr>
                    <td>{{ e.nameEnglish }}</td>
                    <td lang="hi">{{ e.nameHindi }}</td>
                    <td>{{ months[e.monthIndex].nameEnglish }}</td>
                    <td>{{ e.paksha }}</td>
                  </tr>
                }
              </tbody>
            </table>
            <p class="table-note">Months use Purnimanta names; for Krishna paksha Ekadashis, Amanta calendars use the previous month’s name.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container prose">
        <h2>Words you will see in a Panchang</h2>
        <div class="grid-2 terms">
          <div class="card"><h3>Tithi</h3><p>A lunar day, the time the moon takes to move 12 degrees ahead of the sun. It rarely matches a 24-hour day, so a tithi can start in the afternoon and end the next morning.</p></div>
          <div class="card"><h3>Paksha</h3><p>A fortnight of fifteen tithis. Shukla paksha is the bright half, when the moon grows towards Purnima; Krishna paksha is the dark half, when it shrinks towards Amavasya.</p></div>
          <div class="card"><h3>Purnima &amp; Amavasya</h3><p>The full moon and the new moon. Many festivals and monthly fasts, such as Satyanarayan katha on Purnima and offerings to ancestors on Amavasya, are tied to these two days.</p></div>
          <div class="card"><h3>Vrat &amp; Parana</h3><p>A vrat is a vow, usually a fast kept with a specific prayer. Parana is the proper breaking of that fast, often at a set time the next day.</p></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta card">
          <app-icon name="sparkles" [size]="28" />
          <h2>Get this year’s exact dates for your city</h2>
          <p>
            Tithis, sunrise and moonrise change with location, so the exact festival day, puja muhurat and Ekadashi Parana time
            can differ between Delhi, Mumbai and Chennai. The free Panchang app works them out for wherever you are.
          </p>
          <div class="cta-actions">
            <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              Open the Panchang <app-icon name="external" [size]="16" />
            </a>
            <a routerLink="/panchang-guide" class="btn btn-outline">How to read a Panchang <app-icon name="arrow" [size]="16" /></a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    :host { display: block; overflow-x: clip; }
    h2 { font-size: var(--fs-h2); }
    .note { display: flex; gap: .75rem; align-items: flex-start; background: var(--surface-alt); margin-top: 1rem; }
    .note p { margin: 0; }
    .note app-icon { color: var(--primary); margin-top: .2rem; }
    .hint, .count, .table-note { color: var(--text-muted); font-size: .9rem; }
    .wheel { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 160px), 1fr)); gap: .75rem; margin: 1rem 0 1.25rem; }
    .tile {
      display: flex; flex-direction: column; align-items: flex-start; gap: .2rem; text-align: left; font: inherit;
      color: var(--text); background: var(--surface); border: 1px solid var(--border-soft); border-radius: var(--radius);
      padding: .8rem; cursor: pointer; min-width: 0;
    }
    .tile.on { border-color: var(--primary); background: var(--primary-soft); box-shadow: 0 0 0 2px var(--primary) inset; }
    .tile:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
    .tile-top { display: flex; justify-content: space-between; width: 100%; font-size: .75rem; color: var(--text-muted); }
    .tile-num { font-weight: 700; color: var(--accent); }
    .tile-hi { font-size: 1.35rem; font-weight: 700; line-height: 1.2; }
    .tile-en { font-weight: 600; }
    .tile-span { display: inline-flex; align-items: center; gap: .3rem; font-size: .8rem; color: var(--text-muted); }
    .chips { display: flex; flex-wrap: wrap; gap: .25rem; margin-top: .4rem; }
    .chip {
      font-size: .7rem; line-height: 1.3; padding: .15rem .45rem; border-radius: 999px;
      background: var(--surface-alt); border: 1px solid var(--border-soft); overflow-wrap: anywhere;
    }
    .chip-muted { color: var(--text-muted); }
    .filters { display: flex; flex-direction: column; gap: .6rem; margin-bottom: 1rem; }
    .pill-bar { flex-wrap: wrap; align-items: center; }
    .month-note { background: var(--surface-alt); border-left: 3px solid var(--primary); padding: .6rem .8rem; border-radius: var(--radius); }
    .fest-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 1rem; }
    .fest { min-width: 0; }
    .fest-head { display: flex; justify-content: space-between; gap: .5rem; align-items: flex-start; }
    .fest h3 { margin: 0; }
    .fest-hi { color: var(--primary); font-weight: 600; }
    .fest h4 { margin: .9rem 0 .25rem; font-size: .95rem; }
    .fest p { margin: 0; }
    .facts { display: grid; gap: .35rem; margin: .8rem 0 0; padding: .6rem .7rem; background: var(--surface-alt); border-radius: var(--radius); }
    .facts div { display: grid; grid-template-columns: 6.5rem 1fr; gap: .5rem; }
    .facts dt { display: inline-flex; align-items: center; gap: .3rem; font-weight: 600; color: var(--text-muted); font-size: .85rem; }
    .facts dd { margin: 0; font-size: .9rem; }
    .fast, .regional { display: flex; gap: .4rem; align-items: flex-start; margin-top: .8rem !important; font-size: .9rem; }
    .fast app-icon { color: var(--accent); margin-top: .2rem; }
    .regional { color: var(--text-muted); }
    .regional app-icon { margin-top: .2rem; }
    .eka { align-items: start; }
    .table-wrap { max-width: 100%; }
    .eka-table { width: 100%; border-collapse: collapse; font-size: .9rem; min-width: 340px; }
    .eka-table th, .eka-table td { text-align: left; padding: .45rem .55rem; border-bottom: 1px solid var(--border-soft); }
    .eka-table th { background: var(--surface-alt); font-weight: 600; }
    .terms h3 { margin-top: 0; }
    .terms p { margin-bottom: 0; }
    .cta { text-align: center; background: var(--primary-soft); border: 1px solid var(--border-soft); }
    .cta app-icon { color: var(--primary); }
    .cta p { max-width: 42rem; margin: 0 auto 1.1rem; color: var(--text-muted); }
    .cta-actions { display: flex; flex-wrap: wrap; gap: .65rem; justify-content: center; }
    .cta-actions .btn { display: inline-flex; align-items: center; gap: .4rem; }
    @media (max-width: 480px) {
      .facts div { grid-template-columns: 1fr; gap: .1rem; }
      .fest-head { flex-direction: column; }
    }
  `,
})
export class FestivalsPageComponent {
  private readonly seo = inject(SeoHubService);

  readonly months = HINDU_MONTHS;
  readonly ekadashis = EKADASHIS;
  readonly ekadashiExplainer = EKADASHI_EXPLAINER;
  readonly adhikEkadashis = ADHIK_EKADASHIS;
  readonly total = FESTIVALS.length;
  readonly categoryFilters: readonly CategoryFilter[] = ['All', ...FESTIVAL_CATEGORIES];

  readonly monthTiles = HINDU_MONTHS.map((m, index) => ({
    ...m,
    index,
    festivals: FESTIVALS.filter((f) => f.monthIndex === index),
  }));

  readonly selectedMonth = signal<number | null>(null);
  readonly selectedCategory = signal<CategoryFilter>('All');

  readonly filtered = computed(() => {
    const month = this.selectedMonth();
    const cat = this.selectedCategory();
    return FESTIVALS.filter(
      (f) => (month === null || f.monthIndex === month) && (cat === 'All' || f.category === cat),
    );
  });

  constructor() {
    this.seo.update({
      title: 'Hindu Festivals Through the Year — Tithi, Meaning & Traditions | keshavsingh.in',
      description:
        'A month-by-month guide to Hindu festivals, vrats and all 24 Ekadashis: the tithi each falls on, its usual Gregorian window, what it celebrates and how families observe it.',
      path: '/festivals',
      ogType: 'article',
      crumbName: 'Festivals',
    });
  }

  toggleMonth(index: number): void {
    this.selectedMonth.update((current) => (current === index ? null : index));
  }
}
