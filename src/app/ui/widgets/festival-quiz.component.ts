import { Component, ElementRef, afterEveryRender, computed, inject, signal, viewChild } from '@angular/core';
import { I18nHubService } from '../../services/i18n-hub.service';
import { IconComponent } from '../icon.component';

interface QuizQuestion {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

const QUESTIONS: QuizQuestion[] = [
  {
    q: 'Diwali is celebrated on which tithi?',
    options: ['Purnima of Kartik', 'Amavasya of Kartik', 'Ekadashi of Ashwin', 'Navami of Chaitra'],
    answer: 1,
    why: 'Diwali falls on Kartik Amavasya, the new-moon night, which is why the whole town lights diyas.',
  },
  {
    q: 'How many nakshatras are there in the Hindu calendar?',
    options: ['12', '24', '27', '30'],
    answer: 2,
    why: 'The Moon passes through 27 nakshatras, each covering 13°20′ of the sky.',
  },
  {
    q: 'Ram Navami marks the birth of Shri Ram. On which tithi is it?',
    options: ['Chaitra Shukla Navami', 'Bhadrapada Krishna Ashtami', 'Magha Shukla Panchami', 'Shravan Purnima'],
    answer: 0,
    why: 'Ram Navami is on the ninth day of the bright half of Chaitra. Krishna Janmashtami is the Bhadrapada Ashtami.',
  },
  {
    q: 'Rahu Kaal is a daily period people avoid for new beginnings. Roughly how long is it?',
    options: ['15 minutes', 'About 1.5 hours', '4 hours', 'The whole afternoon'],
    answer: 1,
    why: 'The daytime is split into 8 parts and one of them is Rahu Kaal, so it lasts about an hour and a half.',
  },
  {
    q: 'Raksha Bandhan is celebrated on which day?',
    options: ['Shravan Purnima', 'Kartik Amavasya', 'Phalguna Purnima', 'Ashwin Dashami'],
    answer: 0,
    why: 'Raksha Bandhan is on the full moon of Shravan. Holi is on Phalguna Purnima and Dussehra on Ashwin Dashami.',
  },
];

/** Same questions in Hindi, in the same order and with the same answer index. */
const QUESTIONS_HI: QuizQuestion[] = [
  {
    q: 'दीवाली किस तिथि को मनाई जाती है?',
    options: ['कार्तिक पूर्णिमा', 'कार्तिक अमावस्या', 'आश्विन एकादशी', 'चैत्र नवमी'],
    answer: 1,
    why: 'दीवाली कार्तिक अमावस्या, यानी नए चाँद की रात को पड़ती है, इसीलिए पूरा नगर दीये जलाता है।',
  },
  {
    q: 'हिंदू कैलेंडर में कितने नक्षत्र होते हैं?',
    options: ['12', '24', '27', '30'],
    answer: 2,
    why: 'चंद्रमा 27 नक्षत्रों से होकर गुज़रता है, और हर नक्षत्र आकाश के 13°20′ भाग में फैला है।',
  },
  {
    q: 'राम नवमी श्री राम के जन्म का दिन है। यह किस तिथि को होती है?',
    options: ['चैत्र शुक्ल नवमी', 'भाद्रपद कृष्ण अष्टमी', 'माघ शुक्ल पंचमी', 'श्रावण पूर्णिमा'],
    answer: 0,
    why: 'राम नवमी चैत्र के शुक्ल पक्ष के नौवें दिन होती है। कृष्ण जन्माष्टमी भाद्रपद की अष्टमी को होती है।',
  },
  {
    q: 'राहु काल रोज़ का वह समय है जिसमें लोग नई शुरुआत से बचते हैं। यह लगभग कितना लंबा होता है?',
    options: ['15 मिनट', 'लगभग डेढ़ घंटा', '4 घंटे', 'पूरी दोपहर'],
    answer: 1,
    why: 'दिन को 8 भागों में बाँटा जाता है और उनमें से एक राहु काल होता है, इसलिए यह लगभग डेढ़ घंटे का होता है।',
  },
  {
    q: 'रक्षा बंधन किस दिन मनाया जाता है?',
    options: ['श्रावण पूर्णिमा', 'कार्तिक अमावस्या', 'फाल्गुन पूर्णिमा', 'आश्विन दशमी'],
    answer: 0,
    why: 'रक्षा बंधन श्रावण की पूर्णिमा को होता है। होली फाल्गुन पूर्णिमा को और दशहरा आश्विन दशमी को होता है।',
  },
];

@Component({
  selector: 'app-festival-quiz',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="card widget">
      <span class="icon-chip" style="background: linear-gradient(135deg, #0891b2, #2563eb)"><app-icon name="trophy" [size]="22" /></span>
      <h3>{{ i18n.t('quiz.title') }}</h3>
      @if (!done()) {
        <div class="progress" role="progressbar" [attr.aria-label]="i18n.t('quiz.progress')" aria-valuemin="0" [attr.aria-valuemax]="total"
          [attr.aria-valuenow]="index() + (picked() !== null ? 1 : 0)"><div [style.width.%]="((index() + (picked() !== null ? 1 : 0)) / total) * 100"></div></div>
        <p class="muted small">{{ i18n.tp('quiz.status', { n: i18n.num(index() + 1), total: i18n.num(total), score: i18n.num(score()) }) }}</p>
        <p class="q" id="quiz-q" tabindex="-1" #question>{{ current().q }}</p>
        <div class="opts" role="group" aria-labelledby="quiz-q">
          @for (o of current().options; track $index; let i = $index) {
            <button type="button" class="opt" [disabled]="picked() !== null"
              [class.right]="picked() !== null && i === current().answer"
              [class.wrong]="picked() === i && i !== current().answer"
              (click)="pick(i)">
              <span class="opt-key" aria-hidden="true">{{ i18n.isHindi() ? lettersHi[i] : letters[i] }}</span>
              <span class="opt-text">{{ o }}</span>
              @if (picked() !== null && i === current().answer) {
                <span class="opt-mark"><app-icon name="check" [size]="16" /><span class="visually-hidden">{{ i18n.t('ui.rightAnswer') }}</span></span>
              } @else if (picked() === i) {
                <span class="opt-mark" aria-hidden="true">&#10005;</span><span class="visually-hidden">{{ i18n.t('ui.yourAnswer') }}</span>
              }
            </button>
          }
        </div>
      } @else {
        <p class="score" tabindex="-1" #scoreEl>{{ i18n.num(score()) }} / {{ i18n.num(total) }}</p>
        <p class="muted">{{ i18n.t(score() === total ? 'quiz.perfect' : score() >= 3 ? 'quiz.nice' : 'quiz.goodTry') }}</p>
      }
      <div aria-live="polite" class="live">
        @if (!done() && picked() !== null) {
          <p class="why" [class.why-right]="picked() === current().answer" [class.why-wrong]="picked() !== current().answer">
            <strong>{{ picked() === current().answer ? i18n.t('ui.correct') : i18n.t('ui.notQuite') }}</strong> {{ current().why }}
          </p>
        }
      </div>
      @if (!done() && picked() !== null) {
        <button type="button" class="btn btn-primary btn-sm next-btn" #nextBtn (click)="next()">{{ i18n.t(index() + 1 < total ? 'quiz.next' : 'quiz.seeScore') }}</button>
      }
      @if (done()) {
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" (click)="restart()">{{ i18n.t('quiz.again') }}</button>
          <a href="https://pratiyogita.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">{{ i18n.t('quiz.more') }} <app-icon name="external" [size]="14" /></a>
        </div>
      }
    </div>
  `,
  styles: `
    .widget { display: grid; gap: 0.7rem; align-content: start; }
    h3 { margin: 0.2rem 0 0; }
    .muted { color: var(--text-muted); margin: 0; }
    .small { font-size: 0.8rem; }
    .progress { height: 6px; border-radius: 999px; background: var(--surface-muted); overflow: hidden; }
    .progress div { height: 100%; background: var(--primary); transition: width 200ms ease; }
    .q { font-weight: 700; margin: 0; }
    .opts { display: grid; gap: 0.45rem; }
    .opt { display: flex; align-items: center; gap: 0.65rem; text-align: left; padding: 0.55rem 0.75rem; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font: inherit; cursor: pointer; transition: border-color 140ms ease, background-color 140ms ease; }
    .opt:hover:not(:disabled) { border-color: var(--primary); background: var(--primary-soft); }
    .opt:disabled { cursor: default; }
    .opt:disabled:not(.right):not(.wrong) { opacity: 0.7; }
    .opt-key { flex-shrink: 0; width: 1.6rem; height: 1.6rem; border-radius: 50%; display: grid; place-items: center; font-size: 0.78rem; font-weight: 700; background: var(--surface-alt); color: var(--text-muted); border: 1px solid var(--border-soft); }
    .opt-text { flex: 1; }
    .opt-mark { flex-shrink: 0; display: inline-flex; font-weight: 800; }
    .opt.right { background: var(--success-soft); border-color: var(--success); }
    .opt.right .opt-key, .opt.right .opt-mark { color: var(--success); border-color: var(--success); }
    .opt.wrong { background: var(--danger-soft); border-color: var(--danger); }
    .opt.wrong .opt-key, .opt.wrong .opt-mark { color: var(--danger); border-color: var(--danger); }
    .live:empty { display: none; }
    .why { margin: 0; font-size: 0.9rem; padding: 0.65rem 0.8rem; border-radius: 10px; border-left: 3px solid var(--border); background: var(--surface-alt); }
    .why-right { border-left-color: var(--success); }
    .why-wrong { border-left-color: var(--danger); }
    .next-btn { justify-self: start; }
    .q:focus, .score:focus { outline: none; }
    .score { font-size: 2.2rem; font-weight: 800; margin: 0; color: var(--primary); }
    .row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  `,
})
export class FestivalQuizComponent {
  readonly i18n = inject(I18nHubService);
  readonly letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  readonly lettersHi = ['क', 'ख', 'ग', 'घ', 'ङ', 'च'];
  private readonly nextBtn = viewChild<ElementRef<HTMLButtonElement>>('nextBtn');
  private readonly question = viewChild<ElementRef<HTMLElement>>('question');
  private readonly scoreEl = viewChild<ElementRef<HTMLElement>>('scoreEl');
  /** Element to focus after the next render, so keyboard users never lose their place. */
  private focusTarget: 'next' | 'question' | 'score' | null = null;

  constructor() {
    afterEveryRender(() => {
      const target = this.focusTarget;
      if (!target) return;
      this.focusTarget = null;
      const el = target === 'next' ? this.nextBtn() : target === 'question' ? this.question() : this.scoreEl();
      el?.nativeElement.focus();
    });
  }

  readonly total = QUESTIONS.length;
  readonly index = signal(0);
  readonly picked = signal<number | null>(null);
  readonly score = signal(0);
  readonly done = signal(false);
  readonly current = computed(() => (this.i18n.isHindi() ? QUESTIONS_HI : QUESTIONS)[this.index()]);

  pick(i: number): void {
    if (this.picked() !== null) return;
    this.picked.set(i);
    if (i === this.current().answer) this.score.update((s) => s + 1);
    // The clicked option is now disabled, which would drop focus to <body>.
    this.focusTarget = 'next';
  }

  next(): void {
    if (this.index() + 1 >= this.total) {
      this.done.set(true);
      this.focusTarget = 'score';
      return;
    }
    this.index.update((i) => i + 1);
    this.picked.set(null);
    this.focusTarget = 'question';
  }

  restart(): void {
    this.index.set(0);
    this.picked.set(null);
    this.score.set(0);
    this.done.set(false);
    this.focusTarget = 'question';
  }
}
