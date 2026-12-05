import { Component, computed, signal } from '@angular/core';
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

@Component({
  selector: 'app-festival-quiz',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="card widget">
      <span class="icon-chip" style="background: linear-gradient(135deg, #0891b2, #2563eb)"><app-icon name="trophy" [size]="22" /></span>
      <h3>Quick quiz: festivals &amp; the Panchang</h3>
      @if (!done()) {
        <div class="progress" aria-hidden="true"><div [style.width.%]="(index() / total) * 100"></div></div>
        <p class="muted small">Question {{ index() + 1 }} of {{ total }}</p>
        <p class="q">{{ current().q }}</p>
        <div class="opts">
          @for (o of current().options; track o; let i = $index) {
            <button type="button" class="opt" [disabled]="picked() !== null"
              [class.right]="picked() !== null && i === current().answer"
              [class.wrong]="picked() === i && i !== current().answer"
              (click)="pick(i)">{{ o }}</button>
          }
        </div>
        @if (picked() !== null) {
          <p class="why" aria-live="polite">{{ picked() === current().answer ? 'Correct! ' : 'Not quite. ' }}{{ current().why }}</p>
          <button type="button" class="btn btn-primary btn-sm" (click)="next()">{{ index() + 1 < total ? 'Next question' : 'See my score' }}</button>
        }
      } @else {
        <p class="score">{{ score() }} / {{ total }}</p>
        <p class="muted">{{ score() === total ? 'Perfect! You know your Panchang.' : score() >= 3 ? 'Nicely done!' : 'Good try. The Panchang app explains every tithi and festival.' }}</p>
        <div class="row">
          <button type="button" class="btn btn-outline btn-sm" (click)="restart()">Play again</button>
          <a href="https://pratiyogita.keshavsingh.in" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">More quizzes on Pratiyogita <app-icon name="external" [size]="14" /></a>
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
    .opt { text-align: left; padding: 0.6rem 0.8rem; border-radius: 10px; border: 1px solid var(--border); background: var(--surface); color: var(--text); font: inherit; cursor: pointer; }
    .opt:hover:not(:disabled) { border-color: var(--primary); }
    .opt:disabled { cursor: default; }
    .opt.right { background: #dcfce7; border-color: #16a34a; color: #14532d; }
    .opt.wrong { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
    .why { margin: 0; font-size: 0.9rem; }
    .score { font-size: 2.2rem; font-weight: 800; margin: 0; color: var(--primary); }
    .row { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  `,
})
export class FestivalQuizComponent {
  readonly total = QUESTIONS.length;
  readonly index = signal(0);
  readonly picked = signal<number | null>(null);
  readonly score = signal(0);
  readonly done = signal(false);
  readonly current = computed(() => QUESTIONS[this.index()]);

  pick(i: number): void {
    if (this.picked() !== null) return;
    this.picked.set(i);
    if (i === this.current().answer) this.score.update((s) => s + 1);
  }

  next(): void {
    if (this.index() + 1 >= this.total) {
      this.done.set(true);
      return;
    }
    this.index.update((i) => i + 1);
    this.picked.set(null);
  }

  restart(): void {
    this.index.set(0);
    this.picked.set(null);
    this.score.set(0);
    this.done.set(false);
  }
}
