import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DEFAULT_CITIES, LivePanchang, PanchangCity, PanchangLiveService } from '../../services/panchang-live.service';
import { IconComponent } from '../icon.component';

@Component({
  selector: 'app-birth-tithi',
  standalone: true,
  imports: [FormsModule, IconComponent],
  template: `
    <div class="card widget">
      <span class="icon-chip" style="background: linear-gradient(135deg, #ea580c, #db2777)"><app-icon name="calendar" [size]="22" /></span>
      <h3>Which tithi were you born on?</h3>
      <p class="muted">Enter a birthday (yours, or a family member's) and see the Hindu calendar date for it.</p>
      <form class="row" (ngSubmit)="find()">
        <label class="grow">
          <span class="lbl">Date of birth</span>
          <input class="input" type="date" name="dob" min="1900-01-01" max="2100-12-31" required
            [ngModel]="dob()" (ngModelChange)="dob.set($event)" />
        </label>
        <label class="grow">
          <span class="lbl">Born in</span>
          <select class="input" name="city" [ngModel]="city()" (ngModelChange)="city.set($event)">
            @for (c of cities(); track c.id) { <option [value]="c.name">{{ c.name }}</option> }
          </select>
        </label>
        <button class="btn btn-primary" type="submit" [disabled]="loading()">{{ loading() ? 'Finding…' : 'Find my tithi' }}</button>
      </form>
      @if (error()) { <p class="err" role="alert">{{ error() }}</p> }
      @if (result(); as r) {
        <div class="result" aria-live="polite">
          <p class="big">{{ r.tithi }}</p>
          <p>{{ r.paksha }}, {{ r.monthPurnimanta }} month · Vikram Samvat {{ r.vikramSamvat }}</p>
          <p class="muted">Nakshatra at sunrise: <strong>{{ r.nakshatra }}</strong> · Moon sign: <strong>{{ r.moonSign }}</strong></p>
          <p class="muted small">Calculated at sunrise in {{ r.location }}, the traditional way. Your Hindu birthday falls on this tithi each year.</p>
        </div>
      }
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
    .err { color: var(--danger, #dc2626); margin: 0; font-size: 0.88rem; }
    .result { padding: 0.9rem 1rem; border-radius: 12px; background: var(--primary-soft); display: grid; gap: 0.25rem; }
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
  readonly result = signal<LivePanchang | null>(null);

  ngOnInit(): void {
    this.api.cities().subscribe((list) => {
      this.cities.set(list);
      if (!list.some((c) => c.name === this.city())) this.city.set(list[0].name);
    });
  }

  find(): void {
    const date = this.dob();
    if (!this.api.isValidDate(date)) {
      this.error.set('Please pick a date between 1900 and 2100.');
      return;
    }
    if (!this.cities().some((c) => c.name === this.city())) return;
    this.error.set('');
    this.loading.set(true);
    this.api.daily(this.city(), date).subscribe((p) => {
      this.loading.set(false);
      this.result.set(p);
      if (!p) this.error.set("Couldn't reach the Panchang server. Please try again in a moment.");
    });
  }
}
