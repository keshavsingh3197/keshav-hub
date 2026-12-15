import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay, timeout } from 'rxjs/operators';

/** Public, read-only Panchang API behind panchang.keshavsingh.in (CORS allows keshavsingh.in). */
const PANCHANG_API = 'https://panchang-api.keshavsingh.in/api/panchang';

export interface ChoghadiyaSlot {
  name: string;
  type: string;
  timeRange: string;
}

export interface LivePanchang {
  formattedDate: string;
  location: string;
  vikramSamvat: string;
  monthPurnimanta: string;
  paksha: string;
  tithi: string;
  tithiEndTime: string;
  nakshatra: string;
  nakshatraEndTime: string;
  yoga: string;
  karana: string;
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonSign: string;
  ritu?: string;
  rahuKaal: string;
  abhijitMuhurat: string;
  brahmaMuhurat: string;
  dayChoghadiya: ChoghadiyaSlot[];
  tithiPercentElapsedAtSunrise?: number;
  dailySanskritSutra?: string;
  dailySutraMeaning?: string;
}

export interface PanchangCity {
  id: string;
  name: string;
  labelHindi?: string;
}

/** Same fallback list the Panchang app ships with, used if the city list can't be fetched. */
export const DEFAULT_CITIES: PanchangCity[] = [
  { id: 'city-del', name: 'New Delhi, India', labelHindi: 'नई दिल्ली, भारत' },
  { id: 'city-vns', name: 'Varanasi, India', labelHindi: 'वाराणसी, भारत' },
  { id: 'city-ayo', name: 'Ayodhya, India', labelHindi: 'अयोध्या, भारत' },
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

@Injectable({ providedIn: 'root' })
export class PanchangLiveService {
  private readonly http = inject(HttpClient);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private cities$?: Observable<PanchangCity[]>;

  /** Cities the Panchang API knows about; only these names are ever sent back to it. */
  cities(): Observable<PanchangCity[]> {
    if (!this.isBrowser) return of(DEFAULT_CITIES);
    this.cities$ ??= this.http.get<PanchangCity[]>(`${PANCHANG_API}/cities`).pipe(
      timeout(45000),
      map((list) =>
        Array.isArray(list)
          ? list
              .filter((c) => typeof c?.name === 'string' && c.name.length < 80)
              .map((c) => (typeof c.labelHindi === 'string' && c.labelHindi.length < 80 ? c : { ...c, labelHindi: undefined }))
          : [],
      ),
      map((list) => (list.length ? list : DEFAULT_CITIES)),
      catchError(() => of(DEFAULT_CITIES)),
      shareReplay(1),
    );
    return this.cities$;
  }

  /** Panchang for a date (YYYY-MM-DD, optional = today in India) at a known city. Emits null on any failure. */
  daily(location: string, isoDate?: string): Observable<LivePanchang | null> {
    if (!this.isBrowser) return of(null);
    if (isoDate !== undefined && !this.isValidDate(isoDate)) return of(null);
    let params = new HttpParams().set('location', location.slice(0, 80));
    if (isoDate) params = params.set('date', isoDate);
    return this.http.get<LivePanchang>(`${PANCHANG_API}/daily`, { params }).pipe(
      timeout(45000),
      map((p) => (p && typeof p.tithi === 'string' ? p : null)),
      catchError(() => of(null)),
    );
  }

  /** Real calendar date between 1900-01-01 and 2100-12-31. */
  isValidDate(isoDate: string): boolean {
    if (!ISO_DATE.test(isoDate)) return false;
    const d = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== isoDate) return false;
    const y = d.getUTCFullYear();
    return y >= 1900 && y <= 2100;
  }
}
