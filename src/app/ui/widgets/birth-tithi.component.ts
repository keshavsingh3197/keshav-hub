import { Component, ElementRef, OnInit, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { monthTerm, panchangTerm, rashiTerm } from '../../data/panchang-terms';
import { I18nHubService } from '../../services/i18n-hub.service';
import { DEFAULT_CITIES, LivePanchang, PanchangCity, PanchangLiveService } from '../../services/panchang-live.service';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'app-birth-tithi',
  standalone: true,
  imports: [FormsModule, IconComponent],
  template: `
    <div class="card widget">
      <span class="icon-chip" style="background: linear-gradient(135deg, #ea580c, #db2777)"><app-icon name="calendar" [size]="22" /></span>
      <h3>{{ i18n.t('birthTithi.title') }}</h3>
      <p class="muted">{{ i18n.t('birthTithi.sub') }}</p>
      <form class="row" (ngSubmit)="find()" novalidate [attr.aria-busy]="loading()">
        <label class="grow">
          <span class="lbl">{{ i18n.t('birthTithi.dob') }}</span>
          <input #dobInput class="input" type="date" name="dob" min="1900-01-01" max="2100-12-31" required
            [attr.aria-invalid]="dateError() ? 'true' : null" [attr.aria-describedby]="dateError() ? 'birth-tithi-dob-err' : null"
            [ngModel]="dob()" (ngModelChange)="onDob($event)" />
        </label>
        <label class="grow">
          <span class="lbl">{{ i18n.t('birthTithi.bornIn') }}</span>
          <select class="select" name="city" [ngModel]="city()" (ngModelChange)="city.set($event)">
            @for (c of cities(); track c.id) { <option [value]="c.name">{{ i18n.isHindi() && c.labelHindi ? c.labelHindi : c.name }}</option> }
          </select>
        </label>
        <button class="btn btn-primary" type="submit" [disabled]="loading()">
          @if (loading()) { <span class="spinner" aria-hidden="true"></span> {{ i18n.t('birthTithi.finding') }} } @else { {{ i18n.t('birthTithi.find') }} }
        </button>
      </form>
      @if (dateError()) {
        <p class="field-error" id="birth-tithi-dob-err" role="alert">{{ i18n.t(dateError()) }}</p>
      }
      @if (error()) {
        <div class="callout callout-danger err-box" role="alert">
          <span>{{ i18n.t(error()) }}</span>
          <button type="button" class="btn btn-outline btn-sm" (click)="find()" [disabled]="loading()">{{ i18n.t('ui.retry') }}</button>
        </div>
      }
      <div aria-live="polite" class="live">
        @if (result(); as r) {
          <div class="result">
            <p class="big">{{ term(r.tithi) }}</p>
            <p>{{ i18n.tp('birthTithi.line', { paksha: term(r.paksha), month: month(r.monthPurnimanta), vs: samvat(r.vikramSamvat) }) }}</p>
            <p class="muted">{{ i18n.t('birthTithi.nak') }} <strong>{{ term(r.nakshatra) }}</strong> · {{ i18n.t('birthTithi.moonSign') }} <strong>{{ rashi(r.moonSign) }}</strong></p>
            <p class="muted small">{{ i18n.tp('birthTithi.note', { place: placeLabel(r.location) }) }}</p>
          </div>
        }
      </div>
    </div>
  `,
  styles: `
    .widget { display: grid; gap: 0.7rem; align-content: start; }
    h3 { margin: 0.2rem 0 0; }
    .muted { color: var(--text-muted); margin: 0; }
    .small { font-size: 0.8rem; }
    .row { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: flex-end; }
    .grow { flex: 1 1 150px; display: grid; gap: 0.25rem; min-width: 0; }
    .lbl { font-size: 0.78rem; font-weight: 700; color: var(--text-subtle); }
    .row .btn { flex: 0 0 auto; }
    @media (max-width: 480px) { .row .btn { flex: 1 1 100%; } }
    .err-box { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; justify-content: space-between; font-size: 0.88rem; padding: 0.7rem 0.9rem; }
    .live:empty { display: none; }
    .result { padding: 0.9rem 1rem; border-radius: 12px; background: var(--primary-soft); border: 1px solid color-mix(in srgb, var(--primary) 25%, transparent); display: grid; gap: 0.25rem; }
    .result p { margin: 0; }
    .big { font-size: 1.35rem; font-weight: 800; color: var(--primary); }
  `,
})
export class BirthTithiComponent implements OnInit {
  private readonly api = inject(PanchangLiveService);
  readonly cities = signal<PanchangCity[]>(DEFAULT_CITIES);
  readonly city = signal(DEFAULT_CITIES[0].name);
  readonly dob = signal('');
  readonly loading = signal(false);
  readonly error = signal('');
  readonly dateError = signal('');
  readonly result = signal<LivePanchang | null>(null);
  readonly i18n = inject(I18nHubService);
  private readonly dobInput = viewChild<ElementRef<HTMLInputElement>>('dobInput');

  term(name: string): string {
    return panchangTerm(name, this.i18n.locale());
  }

  month(name: string): string {
    return monthTerm(name, this.i18n.locale());
  }

  rashi(name: string): string {
    return rashiTerm(name, this.i18n.locale());
  }

  samvat(value: string): string {
    return this.i18n.isHindi() ? (value ?? '').split('(')[0].trim() : value;
  }

  placeLabel(name: string): string {
    if (!this.i18n.isHindi()) return name;
    return this.cities().find((c) => c.name === name)?.labelHindi || name;
  }

  onDob(value: string): void {
    this.dob.set(value);
    if (this.dateError() && this.api.isValidDate(value)) this.dateError.set('');
  }

  ngOnInit(): void {
    this.api.cities().subscribe((list) => {
      this.cities.set(list);
      if (!list.some((c) => c.name === this.city())) this.city.set(list[0].name);
    });
  }

  find(): void {
    const date = this.dob();
    if (!this.api.isValidDate(date)) {
      this.error.set('');
      this.dateError.set('birthTithi.dateRange');
      this.dobInput()?.nativeElement.focus();
      return;
    }
    if (!this.cities().some((c) => c.name === this.city())) return;
    this.dateError.set('');
    this.error.set('');
    this.loading.set(true);
    this.api.daily(this.city(), date).subscribe((p) => {
      this.loading.set(false);
      this.result.set(p);
      if (!p) this.error.set('birthTithi.serverError');
    });
  }
}
