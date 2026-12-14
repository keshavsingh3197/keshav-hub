import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../ui/icon.component';

const TITHI_NAMES = [
  'Pratipada', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami', 'Shashthi', 'Saptami', 'Ashtami',
  'Navami', 'Dashami', 'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi',
];

/** Which eighth of the daytime is Rahu Kaal, Sunday first (1 = first part after sunrise). */
const RAHU_PART = [8, 2, 7, 5, 6, 4, 3];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const LIMBS = [
  {
    name: 'Tithi', hindi: 'तिथि', icon: 'moon' as const,
    text: 'The lunar day. Every time the Moon moves 12° further ahead of the Sun, a new tithi begins, so a lunar month has 30 tithis. Because the Moon speeds up and slows down, a tithi can last anywhere from about 19 to 26 hours, and it rarely starts at midnight or sunrise.',
  },
  {
    name: 'Vaar', hindi: 'वार', icon: 'sun' as const,
    text: 'The weekday, Sunday (Ravivaar) to Saturday (Shanivaar). In the Panchang a day runs from one sunrise to the next, not from midnight, which is why an early-morning event before sunrise still belongs to the previous vaar.',
  },
  {
    name: 'Nakshatra', hindi: 'नक्षत्र', icon: 'sparkles' as const,
    text: 'The star group the Moon is passing through. The sky is divided into 27 nakshatras of 13°20′ each, from Ashwini to Revati, and each has four quarters called padas. The Moon spends roughly a day in each one, so your birth nakshatra is the Moon’s position when you were born.',
  },
  {
    name: 'Yoga', hindi: 'योग', icon: 'heart' as const,
    text: 'A combination of the Sun’s and Moon’s positions added together, again split into 27 parts. Names such as Siddhi, Shubha and Saubhagya are considered favourable, while Vyatipata and Vaidhriti are traditionally avoided for new beginnings.',
  },
  {
    name: 'Karana', hindi: 'करण', icon: 'clock' as const,
    text: 'Half of a tithi, so there are two karanas in every tithi and 60 in a month. There are 11 karanas in all: seven that repeat through the month and four fixed ones near Amavasya. Vishti, also called Bhadra, is the one most people check before starting something important.',
  },
];

@Component({
  selector: 'app-panchang-guide-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <section class="page-header">
      <div class="container">
        <nav class="breadcrumb" aria-label="Breadcrumb"><a routerLink="/">Home</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">How to read a Panchang</span></nav>
        <span class="eyebrow">A plain-language guide</span>
        <h1>How to read a Hindu Panchang</h1>
        <p class="lead">
          A Panchang looks like a page full of strange words and times. Once you know what each line means, it becomes a simple daily
          planner: what lunar day it is, which hours are good for starting something, and which ones families usually avoid.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>What “Panchang” means</h2>
        <p>
          <em>Panch</em> means five and <em>ang</em> means limb, so a Panchang is a calendar built from five pieces of information about
          the Sun and the Moon. Grandparents read it to pick days for weddings, griha pravesh and puja, and to know when a vrat or festival
          falls. Today most people simply check it on a phone, but the five limbs are still the same.
        </p>
      </div>
      <div class="container limbs">
        @for (l of limbs; track l.name; let i = $index) {
          <article class="card limb">
            <span class="num">{{ i + 1 }}</span>
            <span class="icon-chip" [style.background]="'linear-gradient(135deg,#ea580c,#db2777)'"><app-icon [name]="l.icon" [size]="20" /></span>
            <h3>{{ l.name }} <span class="hi" lang="hi">{{ l.hindi }}</span></h3>
            <p>{{ l.text }}</p>
          </article>
        }
      </div>
    </section>

    <!-- Interactive tithi explorer -->
    <section class="section alt-band">
      <div class="container explorer">
        <div class="prose">
          <span class="eyebrow">Try it</span>
          <h2>See how the Moon makes a tithi</h2>
          <p>
            Drag the slider to move the Moon away from the Sun. Near 0° they line up: that is the new moon, the end of Amavasya. Every 12° adds one
            tithi. Purnima is the last 12° before 180°, when the Moon is opposite the Sun and fully lit. After that the Moon wanes through Krishna Paksha back to
            Amavasya.
          </p>
          <label class="slider">
            <span>Moon ahead of the Sun by <strong>{{ angle() }}°</strong></span>
            <input type="range" min="0" max="359" step="1" [value]="angle()" (input)="setAngle($event)" aria-label="Angle between Moon and Sun in degrees" />
          </label>
          <div class="presets">
            <button type="button" class="pill-btn" (click)="angle.set(354)">Amavasya</button>
            <button type="button" class="pill-btn" (click)="angle.set(42)">Chaturthi</button>
            <button type="button" class="pill-btn" (click)="angle.set(126)">Ekadashi</button>
            <button type="button" class="pill-btn" (click)="angle.set(174)">Purnima</button>
            <button type="button" class="pill-btn" (click)="angle.set(306)">Krishna Ekadashi</button>
          </div>
        </div>
        <div class="card moon-card" aria-live="polite">
          <svg viewBox="0 0 200 200" width="200" height="200" role="img" [attr.aria-label]="'Moon about ' + lit() + ' percent lit'">
            <circle cx="100" cy="100" r="80" class="moon-dark" />
            <path [attr.d]="moonPath()" class="moon-lit" />
          </svg>
          <p class="tithi-name">{{ tithi().name }}</p>
          <p class="muted">{{ tithi().paksha }} · tithi {{ tithi().number }} of 30 · about {{ lit() }}% lit</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
        <h2>Shukla Paksha and Krishna Paksha</h2>
        <p>
          Each lunar month has two halves of 15 tithis. <strong>Shukla Paksha</strong> is the bright half, from the day after Amavasya
          up to Purnima, while the Moon grows. <strong>Krishna Paksha</strong> is the dark half, from the day after Purnima back to
          Amavasya. So “Ekadashi” always needs a paksha with it: there is a Shukla Ekadashi and a Krishna Ekadashi in every month.
        </p>
        <p>
          North India mostly ends the month on Purnima (the <em>Purnimanta</em> system), while Gujarat, Maharashtra and much of South
          India end it on Amavasya (<em>Amanta</em>). The tithis are identical; only the month name for the Krishna Paksha differs. That
          is why the same day can be “Kartik Krishna Ekadashi” in one family and “Ashwin Krishna Ekadashi” in another.
        </p>

        <h2>Why the tithi “at sunrise” matters</h2>
        <p>
          Since a tithi can begin at any hour, the Panchang names each day after the tithi running at local sunrise, called the
          <em>udaya tithi</em>. Occasionally a short tithi begins after one sunrise and ends before the next, so it never touches a
          sunrise and is “skipped” (a <em>kshaya</em> tithi). A long one can cover two sunrises (a <em>vriddhi</em> tithi). This is why
          a festival can fall on different dates in two cities, and why your own city matters when you look up a Panchang.
        </p>

        <h2>Rahu Kaal, Yamaganda and Gulika</h2>
        <p>
          The time from sunrise to sunset is split into eight equal parts. On each weekday one of those parts is Rahu Kaal, a stretch of
          roughly an hour and a half that families avoid for starting new work, travel or purchases. Yamaganda and Gulika Kaal are worked
          out the same way with a different part for each day. Because they depend on your sunrise and sunset, the clock times change
          with your city and the season.
        </p>
      </div>
      <div class="container">
        <div class="card rahu">
          <div class="rahu-head"><strong>Which part of the day is Rahu Kaal?</strong><span class="muted small">each bar = sunrise to sunset, split into 8</span></div>
          @for (d of weekdays; track d; let i = $index) {
            <div class="rahu-row">
              <span class="day">{{ d }}</span>
              <div class="bar">
                @for (p of parts; track p) {
                  <span class="part" [class.rahu-part]="p === rahuPart[i]"></span>
                }
              </div>
            </div>
          }
          <p class="muted small">On a day with sunrise at 6:00 and sunset at 18:00, each part is 90 minutes, so Monday’s Rahu Kaal is 7:30 to 9:00.</p>
        </div>
      </div>
    </section>

    <section class="section alt-band">
      <div class="container prose">
        <h2>Choghadiya, Abhijit and Brahma Muhurat</h2>
        <p>
          <strong>Choghadiya</strong> divides the day and the night into eight periods each. Four are considered good for beginning
          things: <em>Amrit</em>, <em>Shubh</em>, <em>Labh</em> and <em>Char</em>. Three are usually avoided: <em>Udveg</em>,
          <em>Rog</em> and <em>Kaal</em>. Shopkeepers in Gujarat and Rajasthan often open new account books in a Labh or Amrit
          choghadiya, and families use it to pick a time for leaving on a journey.
        </p>
        <p>
          <strong>Abhijit Muhurat</strong> is the window of about 48 minutes around local midday, and is treated as a good time on most
          days. <strong>Brahma Muhurat</strong> is the period roughly an hour and a half before sunrise, traditionally kept for prayer,
          meditation and study.
        </p>

        <h2>Vikram Samvat and the Hindu month</h2>
        <p>
          The year printed on most North Indian Panchangs is the <strong>Vikram Samvat</strong>, which runs about 57 years ahead of the
          Gregorian year. The <strong>Shaka Samvat</strong>, used for India’s national calendar, runs 78 years behind. Twelve lunar
          months make about 354 days, roughly 11 days short of a solar year. To stay in step with the seasons, an extra month called
          <strong>Adhik Maas</strong> is added about once every three years. This is why Diwali or Holi can move by up to three weeks from
          one year to the next.
        </p>

        <h2>Putting it together</h2>
        <p>Here is how a typical line on a Panchang reads, and what it tells you:</p>
        <ul>
          <li><strong>“Margashirsha Krishna Dwadashi until 12:54 AM”</strong>: it is the 12th lunar day of the dark half, and the next tithi begins after midnight.</li>
          <li><strong>“Nakshatra Chitra until 11:50 AM”</strong>: the Moon is in Chitra this morning and moves into Swati before noon.</li>
          <li><strong>“Rahu Kaal 9:35 AM – 10:54 AM”</strong>: avoid starting anything new in this window today.</li>
          <li><strong>“Abhijit 11:51 AM – 12:32 PM”</strong>: a good slot if you need to begin something today.</li>
        </ul>
        <p>
          You don’t need to work any of this out yourself. My <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">Panchang app</a>
          does the calculation for your own city, and the home page of this site shows today’s Panchang live.
        </p>

        <div class="cta-row">
          <a routerLink="/" fragment="today" class="btn btn-primary btn-sm">See today’s Panchang</a>
          <a routerLink="/festivals" class="btn btn-outline btn-sm">Festivals through the year</a>
          <a routerLink="/tools/tithi-nakshatra-lunar-phase-calculator" class="btn btn-outline btn-sm">Tithi &amp; Nakshatra calculator</a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .limbs { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: 1rem; margin-top: 1.25rem; }
    .limb { position: relative; display: grid; gap: 0.5rem; align-content: start; }
    .limb h3 { margin: 0.25rem 0 0; }
    .limb p { margin: 0; color: var(--text-muted); }
    .hi { font-size: 0.9rem; color: var(--text-muted); font-weight: 600; margin-left: 0.25rem; }
    .num { position: absolute; top: 0.9rem; right: 1rem; font-size: 2rem; font-weight: 800; color: var(--primary-soft); line-height: 1; }
    .explorer { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 2rem; align-items: center; }
    .slider { display: grid; gap: 0.4rem; margin-top: 1rem; }
    .slider input { width: 100%; accent-color: var(--primary); }
    .presets { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.8rem; }
    .moon-card { display: grid; justify-items: center; text-align: center; gap: 0.35rem; }
    .moon-card svg { max-width: 100%; height: auto; }
    .moon-dark { fill: #1e293b; stroke: var(--border-soft); stroke-width: 2; }
    .moon-lit { fill: #fde68a; }
    .tithi-name { font-size: 1.5rem; font-weight: 800; margin: 0.25rem 0 0; color: var(--primary); }
    .muted { color: var(--text-muted); margin: 0; }
    .small { font-size: 0.8rem; }
    .rahu { display: grid; gap: 0.5rem; margin-top: 0.5rem; }
    .rahu-head { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.25rem; }
    .rahu-row { display: grid; grid-template-columns: 6.5rem 1fr; gap: 0.6rem; align-items: center; }
    .day { font-size: 0.86rem; font-weight: 600; }
    .bar { display: grid; grid-template-columns: repeat(8, 1fr); gap: 2px; }
    .part { height: 18px; border-radius: 4px; background: var(--surface-alt); border: 1px solid var(--border-soft); }
    .part.rahu-part { background: #dc2626; border-color: #dc2626; }
    .cta-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1.25rem; }
    @media (max-width: 420px) { .rahu-row { grid-template-columns: 5.2rem 1fr; } }
  `,
})
export class PanchangGuidePageComponent {
  readonly limbs = LIMBS;
  readonly weekdays = WEEKDAYS;
  readonly rahuPart = RAHU_PART;
  readonly parts = [1, 2, 3, 4, 5, 6, 7, 8];
  readonly angle = signal(126);

  readonly tithi = computed(() => {
    const n = Math.floor(this.angle() / 12) + 1; // 1..30
    if (n === 15) return { number: n, name: 'Purnima', paksha: 'Shukla Paksha' };
    if (n === 30) return { number: n, name: 'Amavasya', paksha: 'Krishna Paksha' };
    const shukla = n < 15;
    return { number: n, name: TITHI_NAMES[(shukla ? n : n - 15) - 1], paksha: shukla ? 'Shukla Paksha' : 'Krishna Paksha' };
  });

  readonly lit = computed(() => Math.round(((1 - Math.cos((this.angle() * Math.PI) / 180)) / 2) * 100));

  /** Lit part of the Moon: outer half-circle plus an elliptical terminator. */
  readonly moonPath = computed(() => {
    const a = this.angle();
    const r = 80;
    const rx = Math.abs(Math.cos((a * Math.PI) / 180)) * r;
    const top = '100 20';
    const bottom = '100 180';
    if (a < 180) {
      const term = a < 90 ? 0 : 1;
      return `M ${top} A ${r} ${r} 0 0 1 ${bottom} A ${rx.toFixed(2)} ${r} 0 0 ${term} ${top} Z`;
    }
    const term = a < 270 ? 0 : 1;
    return `M ${top} A ${r} ${r} 0 0 0 ${bottom} A ${rx.toFixed(2)} ${r} 0 0 ${term} ${top} Z`;
  });

  setAngle(e: Event): void {
    const v = Number((e.target as HTMLInputElement).value);
    this.angle.set(Number.isFinite(v) ? Math.min(359, Math.max(0, Math.round(v))) : 0);
  }
}
