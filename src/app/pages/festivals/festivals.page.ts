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
import {
  EKADASHI_EXPLAINER_HI,
  FESTIVAL_CATEGORY_KEYS,
  localizeFestival,
  localizeMonth,
} from '../../data/festivals.catalog.hi';
import { panchangTerm } from '../../data/panchang-terms';
import { I18nHubService } from '../../services/i18n-hub.service';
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
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.festivals') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('festivals.eyebrow') }}</span>
        <h1>{{ i18n.t('festivals.title') }}</h1>
        <p class="lead">{{ i18n.t('festivals.lead') }}</p>
      </div>
    </section>

    <section class="section-tight">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>तारीख़ें हर साल क्यों बदलती हैं</h2>
        <p>
          हिंदू त्योहार चंद्र कैलेंडर पर चलते हैं, दीवार पर टँगे ग्रेगोरियन कैलेंडर पर नहीं। हर चंद्र महीना एक अमावस्या या पूर्णिमा से अगली
          तक चलता है और तीस तिथियों में बँटा होता है। हर त्योहार किसी तिथि से जुड़ा है, जैसे “भाद्रपद के कृष्ण पक्ष की अष्टमी”, इसलिए उसकी
          ग्रेगोरियन तारीख़ हर साल खिसकती है। बारह चंद्र महीने मिलकर लगभग 354 दिन होते हैं, यानी सौर वर्ष से लगभग 11 दिन कम, इसीलिए
          दीवाली किसी साल अक्टूबर के आख़िर में और किसी साल नवंबर के बीच में पड़ती है।
        </p>
        <p>
          त्योहार अपनी ऋतुओं से खिसक न जाएँ, इसके लिए कैलेंडर लगभग हर तीन साल में एक अतिरिक्त महीना जोड़ता है, जिसे अधिक मास (पुरुषोत्तम मास
          भी) कहते हैं। अधिक मास के बाद त्योहार लगभग एक महीना आगे चले जाते हैं और फिर धीरे-धीरे पहले आने लगते हैं। तिथि किसी भी घंटे शुरू हो
          सकती है, इसलिए कोई त्योहार किसी दिन पड़ेगा या नहीं, यह इस पर निर्भर करता है कि उसके लिए ज़रूरी समय पर कौन-सी तिथि चल रही है:
          ज़्यादातर के लिए सूर्योदय, जन्माष्टमी के लिए आधी रात, करवा चौथ के लिए चंद्रोदय, और दीवाली की लक्ष्मी पूजा के लिए शाम। इसीलिए एक
          ही त्योहार अलग-अलग शहरों या छपे कैलेंडरों में एक दिन आगे-पीछे हो सकता है।
        </p>
        <div class="note card">
          <app-icon name="book" [size]="18" />
          <p>
            <strong>महीनों के नामों पर एक बात।</strong> उत्तर भारत ज़्यादातर <em>पूर्णिमांत</em> पद्धति मानता है, जिसमें महीना पूर्णिमा पर
            ख़त्म होता है; महाराष्ट्र, गुजरात और दक्षिण का बड़ा हिस्सा <em>अमांत</em> मानता है, जिसमें महीना अमावस्या पर ख़त्म होता है।
            शुक्ल पक्ष का नाम दोनों में एक ही होता है, लेकिन पूर्णिमांत में कृष्ण पक्ष का नाम एक महीना आगे का होता है। यह मार्गदर्शिका
            पूर्णिमांत नाम लेती है और जहाँ ज़रूरी हो वहाँ अमांत नाम बताती है, इसलिए जन्माष्टमी भाद्रपद में दिखती है, जबकि अमांत कैलेंडर उसे
            श्रावण में रखते हैं। त्योहार का दिन वही रहता है।
          </p>
        </div>
      } @else {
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
      }
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <h2>{{ i18n.t('festivals.glance') }}</h2>
        <p class="hint">{{ i18n.t('festivals.hint') }}</p>
        <div class="wheel">
          @for (m of monthTiles(); track m.index) {
            <button
              type="button"
              class="tile card card-interactive"
              [class.on]="selectedMonth() === m.index"
              [attr.aria-pressed]="selectedMonth() === m.index"
              (click)="toggleMonth(m.index)">
              <span class="tile-top">
                <span class="tile-num">{{ i18n.num(m.index + 1) }}</span>
                <span class="tile-ritu">{{ i18n.isHindi() ? m.rituHindi : m.ritu }}</span>
              </span>
              @if (i18n.isHindi()) {
                <span class="tile-hi">{{ m.nameHindi }}</span>
              } @else {
                <span class="tile-hi">{{ m.nameEnglish }}</span>
              }
              <span class="tile-span"><app-icon name="calendar" [size]="13" /> {{ m.gregorianSpan }}</span>
              <span class="chips">
                @for (f of m.festivals; track f.slug) {
                  <span class="chip">{{ i18n.isHindi() ? f.nameHindi : f.nameEnglish }}</span>
                } @empty {
                  <span class="chip chip-muted">{{ i18n.t('festivals.ekaPurnima') }}</span>
                }
              </span>
            </button>
          }
        </div>

        <div class="filters">
          <div class="pill-bar" role="group" [attr.aria-label]="i18n.t('festivals.filterMonth')">
            <button type="button" class="pill-btn" [class.active]="selectedMonth() === null" [attr.aria-pressed]="selectedMonth() === null" (click)="selectedMonth.set(null)">
              {{ i18n.t('festivals.allMonths') }}
            </button>
            @if (selectedMonth() !== null) {
              <span class="badge">{{ monthName(selectedMonth()!) }}</span>
            }
          </div>
          <div class="pill-bar" role="group" [attr.aria-label]="i18n.t('festivals.filterType')">
            @for (c of categoryFilters; track c) {
              <button
                type="button"
                class="pill-btn"
                [class.active]="selectedCategory() === c"
                [attr.aria-pressed]="selectedCategory() === c"
                (click)="selectedCategory.set(c)">
                {{ i18n.t(categoryKeys[c]) }}
              </button>
            }
          </div>
        </div>

        @if (selectedMonth() !== null) {
          <p class="month-note">
            <strong>{{ monthName(selectedMonth()!) }}</strong>
            · {{ localMonths()[selectedMonth()!].ritu }} · {{ localMonths()[selectedMonth()!].note }}
          </p>
        }
        <p class="count" aria-live="polite">{{ i18n.tp('festivals.count', { n: i18n.num(filtered().length), total: i18n.num(total) }) }}</p>

        <div class="fest-list">
          @for (f of filtered(); track f.slug) {
            <article class="card fest" [id]="f.slug">
              <header class="fest-head">
                <div>
                  <h3>{{ i18n.isHindi() ? f.nameHindi : f.nameEnglish }}</h3>
                </div>
                <span class="badge">{{ i18n.t(categoryKeys[f.category]) }}</span>
              </header>
              <dl class="facts">
                <div><dt><app-icon name="moon" [size]="14" /> {{ i18n.t('festivals.tithi') }}</dt><dd>{{ f.tithiRule }}</dd></div>
                <div><dt><app-icon name="calendar" [size]="14" /> {{ i18n.t('festivals.usually') }}</dt><dd>{{ f.usualWindow }}</dd></div>
              </dl>
              <h4>{{ i18n.t('festivals.celebrates') }}</h4>
              <p>{{ f.whatItCelebrates }}</p>
              <h4>{{ i18n.t('festivals.observe') }}</h4>
              <p>{{ f.howFamiliesObserve }}</p>
              <p class="fast"><app-icon name="heart" [size]="14" /> {{ f.fastOrFeast }}</p>
              @if (f.regionalNote) {
                <p class="regional"><app-icon name="globe" [size]="14" /> {{ f.regionalNote }}</p>
              }
            </article>
          } @empty {
            <div class="empty-state">
              <span class="empty-ico" aria-hidden="true"><app-icon name="calendar" [size]="22" /></span>
              <p>{{ i18n.t('festivals.empty') }}</p>
              <button type="button" class="btn btn-outline btn-sm" (click)="selectedMonth.set(null); selectedCategory.set(categoryFilters[0])">{{ i18n.t('festivals.showAll') }}</button>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 id="ekadashi">{{ i18n.t('festivals.ekaTitle') }}</h2>
        <div class="grid-2 eka">
          <div class="prose">
            @for (para of ekadashiExplainer(); track $index) {
              <p>{{ para }}</p>
            }
            <p>
              {{ i18n.t('festivals.adhikIntro') }}
              @for (a of adhikEkadashis; track a.nameEnglish; let last = $last) {
                <strong>{{ i18n.isHindi() ? a.nameHindi : a.nameEnglish }}</strong>{{ last ? i18n.t('festivals.adhikEnd') : i18n.t('festivals.and') }}
              }
            </p>
          </div>
          <div class="table-wrap" style="overflow-x:auto">
            <table class="eka-table">
              <thead>
                <tr><th>{{ i18n.t('festivals.thEka') }}</th><th>{{ i18n.t('festivals.thMonth') }}</th><th>{{ i18n.t('festivals.thPaksha') }}</th></tr>
              </thead>
              <tbody>
                @for (e of ekadashis; track e.nameEnglish) {
                  <tr>
                    <td>{{ i18n.isHindi() ? e.nameHindi : e.nameEnglish }}</td>
                    <td>{{ monthName(e.monthIndex) }}</td>
                    <td>{{ term(e.paksha) }}</td>
                  </tr>
                }
              </tbody>
            </table>
            <p class="table-note">{{ i18n.t('festivals.tableNote') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container prose">
        <h2>{{ i18n.t('festivals.wordsTitle') }}</h2>
        <div class="grid-2 terms">
          <div class="card"><h3>{{ i18n.t('festivals.tithi') }}</h3><p>{{ i18n.t('festivals.wTithi') }}</p></div>
          <div class="card"><h3>{{ i18n.t('festivals.thPaksha') }}</h3><p>{{ i18n.t('festivals.wPaksha') }}</p></div>
          <div class="card"><h3>{{ i18n.t('festivals.wPaTitle') }}</h3><p>{{ i18n.t('festivals.wPa') }}</p></div>
          <div class="card"><h3>{{ i18n.t('festivals.wVratTitle') }}</h3><p>{{ i18n.t('festivals.wVrat') }}</p></div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta card">
          <app-icon name="sparkles" [size]="28" />
          <h2>{{ i18n.t('festivals.ctaTitle') }}</h2>
          <p>{{ i18n.t('festivals.ctaText') }}</p>
          <div class="cta-actions">
            <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              {{ i18n.t('festivals.openPanchang') }} <app-icon name="external" [size]="16" />
            </a>
            <a routerLink="/panchang-guide" class="btn btn-outline">{{ i18n.t('nav.panchangGuide') }} <app-icon name="arrow" [size]="16" /></a>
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
  readonly i18n = inject(I18nHubService);
  readonly categoryKeys = FESTIVAL_CATEGORY_KEYS;

  readonly months = HINDU_MONTHS;
  readonly ekadashis = EKADASHIS;
  readonly ekadashiExplainer = computed(() => (this.i18n.isHindi() ? EKADASHI_EXPLAINER_HI : EKADASHI_EXPLAINER));
  readonly localMonths = computed(() => HINDU_MONTHS.map((m, i) => localizeMonth(m, i, this.i18n.locale())));
  readonly adhikEkadashis = ADHIK_EKADASHIS;
  readonly total = FESTIVALS.length;
  readonly categoryFilters: readonly CategoryFilter[] = ['All', ...FESTIVAL_CATEGORIES];

  readonly monthTiles = computed(() =>
    this.localMonths().map((m, index) => ({
      ...m,
      index,
      festivals: FESTIVALS.filter((f) => f.monthIndex === index),
    })),
  );

  readonly selectedMonth = signal<number | null>(null);
  readonly selectedCategory = signal<CategoryFilter>('All');

  readonly filtered = computed(() => {
    const month = this.selectedMonth();
    const cat = this.selectedCategory();
    const locale = this.i18n.locale();
    return FESTIVALS.filter(
      (f) => (month === null || f.monthIndex === month) && (cat === 'All' || f.category === cat),
    ).map((f) => localizeFestival(f, locale));
  });

  constructor() {
    this.seo.update({
      title: 'Hindu Festivals Through the Year — Tithi, Meaning & Traditions | keshavsingh.in',
      description:
        'A month-by-month guide to Hindu festivals, vrats and all 24 Ekadashis: the tithi each falls on, its usual Gregorian window, what it celebrates and how families observe it.',
      path: '/festivals',
      ogType: 'article',
      localized: () => ({ title: this.i18n.t('seo.festivals.title'), description: this.i18n.t('seo.festivals.description') }),
      crumbName: 'Festivals',
    });
  }

  monthName(index: number): string {
    const m = HINDU_MONTHS[index];
    return this.i18n.isHindi() ? m.nameHindi : m.nameEnglish;
  }

  term(name: string): string {
    return panchangTerm(name, this.i18n.locale());
  }

  toggleMonth(index: number): void {
    this.selectedMonth.update((current) => (current === index ? null : index));
  }
}
