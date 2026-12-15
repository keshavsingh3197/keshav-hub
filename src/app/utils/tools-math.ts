export type GeoTier = 'india' | 'mixed' | 'international';
export type NicheTier = 'entertainment' | 'devotional' | 'tech-dev' | 'finance-edu';

export interface YouTubeEarningsInput {
  monthlyLongViews: number;
  monthlyShortsViews: number;
  geoTier: GeoTier;
  nicheTier: NicheTier;
  monthlySponsorsUsd: number;
  currentWatchHours: number;
  currentShorts90dViews: number;
}

export interface YouTubeEarningsResult {
  calibratedLongRpmUsd: number;
  calibratedShortsRpmUsd: number;
  longRevenueUsd: number;
  shortsRevenueUsd: number;
  totalAdSenseUsd: number;
  totalCombinedUsd: number;
  totalCombinedInr: number;
  blendedRpmUsd: number;
  yppLongProgressPct: number;
  yppShortsProgressPct: number;
}

const GEO_LONG_RPM_USD: Record<GeoTier, number> = {
  india: 1.15,
  mixed: 2.85,
  international: 6.4,
};

const GEO_SHORTS_RPM_USD: Record<GeoTier, number> = {
  india: 0.03,
  mixed: 0.075,
  international: 0.16,
};

const NICHE_MULTIPLIER: Record<NicheTier, number> = {
  entertainment: 0.85,
  devotional: 0.95,
  'tech-dev': 1.75,
  'finance-edu': 2.25,
};

export function calculateYouTubeEarnings(input: YouTubeEarningsInput): YouTubeEarningsResult {
  const longViews = Math.max(0, Number(input.monthlyLongViews) || 0);
  const shortsViews = Math.max(0, Number(input.monthlyShortsViews) || 0);
  const sponsors = Math.max(0, Number(input.monthlySponsorsUsd) || 0);
  const nicheFactor = NICHE_MULTIPLIER[input.nicheTier] ?? 1;

  const calibratedLongRpmUsd = round2(GEO_LONG_RPM_USD[input.geoTier] * nicheFactor);
  const calibratedShortsRpmUsd = round2(GEO_SHORTS_RPM_USD[input.geoTier] * Math.min(1.6, 0.75 + nicheFactor * 0.35));

  const longRevenueUsd = round2((longViews / 1000) * calibratedLongRpmUsd);
  const shortsRevenueUsd = round2((shortsViews / 1000) * calibratedShortsRpmUsd);
  const totalAdSenseUsd = round2(longRevenueUsd + shortsRevenueUsd);
  const totalCombinedUsd = round2(totalAdSenseUsd + sponsors);
  const totalCombinedInr = Math.round(totalCombinedUsd * 85);

  const totalViews = longViews + shortsViews;
  const blendedRpmUsd = totalViews > 0 ? round2((totalAdSenseUsd / totalViews) * 1000) : 0;

  const yppLongProgressPct = Math.min(100, Math.round((Math.max(0, input.currentWatchHours) / 4000) * 100));
  const yppShortsProgressPct = Math.min(100, Math.round((Math.max(0, input.currentShorts90dViews) / 10_000_000) * 100));

  return {
    calibratedLongRpmUsd,
    calibratedShortsRpmUsd,
    longRevenueUsd,
    shortsRevenueUsd,
    totalAdSenseUsd,
    totalCombinedUsd,
    totalCombinedInr,
    blendedRpmUsd,
    yppLongProgressPct,
    yppShortsProgressPct,
  };
}

export interface ShortBeatInput {
  speaker: string;
  emotion: 'excited' | 'funny' | 'surprised' | 'calm' | 'sarcastic';
  dialogue: string;
  visualPrompt: string;
}

export interface ShortPacingResult {
  totalWords: number;
  estimatedSeconds: number;
  hookWords: number;
  hookSeconds: number;
  hookStatus: 'Tight (< 3.5s)' | 'Moderate (3.5s–6s)' | 'Slow (> 6s)';
  beatTimings: { index: number; words: number; seconds: number }[];
}

export function analyzeShortPacing(beats: ShortBeatInput[], wordsPerMinute = 145): ShortPacingResult {
  const safeWpm = Math.max(80, Math.min(240, wordsPerMinute || 145));
  const wordsPerSecond = safeWpm / 60;

  const beatTimings = beats.map((b, idx) => {
    const words = countWords(b.dialogue);
    const seconds = words === 0 ? 1.5 : round2(words / wordsPerSecond + 0.45);
    return { index: idx + 1, words, seconds };
  });

  const totalWords = beatTimings.reduce((sum, x) => sum + x.words, 0);
  const estimatedSeconds = round2(beatTimings.reduce((sum, x) => sum + x.seconds, 0));
  const hookWords = beatTimings[0]?.words ?? 0;
  const hookSeconds = beatTimings[0]?.seconds ?? 0;

  let hookStatus: ShortPacingResult['hookStatus'] = 'Tight (< 3.5s)';
  if (hookSeconds > 6) hookStatus = 'Slow (> 6s)';
  else if (hookSeconds > 3.5) hookStatus = 'Moderate (3.5s–6s)';

  return {
    totalWords,
    estimatedSeconds,
    hookWords,
    hookSeconds,
    hookStatus,
    beatTimings,
  };
}

export interface PanchangKaalResult {
  gregorianDate: string;
  weekdayIndex: number;
  weekdayName: string;
  vikramSamvat: number;
  shakaSamvat: number;
  dayDurationMinutes: number;
  sliceMinutes: number;
  rahuKaal: string;
  yamaganda: string;
  gulikaKaal: string;
  abhijitMuhurat: string;
  /** Clock window of Abhijit Muhurat, given even on Wednesday when it is traditionally avoided. */
  abhijitWindow: string;
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const RAHU_SLICE = [8, 2, 7, 5, 6, 4, 3];
const YAMA_SLICE = [5, 4, 3, 2, 1, 7, 6];
const GULIKA_SLICE = [7, 6, 5, 4, 3, 2, 1];

export function calculatePanchangWindows(dateIso: string, sunriseHhMm: string, sunsetHhMm: string): PanchangKaalResult {
  const parsed = parseIsoDate(dateIso);
  const weekdayIndex = parsed.getDay();
  const month = parsed.getMonth() + 1;
  const day = parsed.getDate();
  const gYear = parsed.getFullYear();

  const afterChaitraNewYear = month > 3 || (month === 3 && day >= 22);
  const vikramSamvat = gYear + (afterChaitraNewYear ? 57 : 56);
  const shakaSamvat = gYear - (afterChaitraNewYear ? 78 : 79);

  const sunriseMin = parseTimeToMinutes(sunriseHhMm, 6 * 60 + 15);
  let sunsetMin = parseTimeToMinutes(sunsetHhMm, 18 * 60 + 5);
  if (sunsetMin <= sunriseMin) sunsetMin = sunriseMin + 12 * 60;

  const dayDurationMinutes = sunsetMin - sunriseMin;
  const sliceMinutes = round2(dayDurationMinutes / 8);

  const formatSlice = (slice1Based: number) => {
    const start = sunriseMin + (slice1Based - 1) * sliceMinutes;
    const end = start + sliceMinutes;
    return `${minutesToClock(start)} – ${minutesToClock(end)}`;
  };

  const muhurtaLen = dayDurationMinutes / 15;
  const abhijitStart = sunriseMin + 7 * muhurtaLen;
  const abhijitEnd = abhijitStart + muhurtaLen;

  return {
    gregorianDate: dateIso,
    weekdayIndex,
    weekdayName: WEEKDAYS[weekdayIndex],
    vikramSamvat,
    shakaSamvat,
    dayDurationMinutes: Math.round(dayDurationMinutes),
    sliceMinutes,
    rahuKaal: formatSlice(RAHU_SLICE[weekdayIndex]),
    yamaganda: formatSlice(YAMA_SLICE[weekdayIndex]),
    gulikaKaal: formatSlice(GULIKA_SLICE[weekdayIndex]),
    abhijitWindow: `${minutesToClock(abhijitStart)} – ${minutesToClock(abhijitEnd)}`,
    abhijitMuhurat:
      weekdayIndex === 3
        ? `Avoided on Wednesday (Noon window: ${minutesToClock(abhijitStart)} – ${minutesToClock(abhijitEnd)})`
        : `${minutesToClock(abhijitStart)} – ${minutesToClock(abhijitEnd)}`,
  };
}

export interface VedicLunarLimbResult {
  elongationDeg: number;
  paksha: 'Shukla Paksha (Waxing)' | 'Krishna Paksha (Waning)';
  tithiNumber: number;
  tithiName: string;
  tithiElapsedPct: number;
  degreesToNextTithi: number;
  nakshatraNumber: number;
  nakshatraName: string;
  nakshatraPada: number;
  yogaNumber: number;
  yogaName: string;
  karanaName: string;
}

const TITHI_NAMES_15 = [
  'Pratipada',
  'Dwitiya',
  'Tritiya',
  'Chaturthi',
  'Panchami',
  'Shashthi',
  'Saptami',
  'Ashtami',
  'Navami',
  'Dashami',
  'Ekadashi',
  'Dwadashi',
  'Trayodashi',
  'Chaturdashi',
];

const NAKSHATRA_NAMES_27 = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha',
  'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

const YOGA_NAMES_27 = [
  'Vishkumbha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana', 'Atiganda', 'Sukarma', 'Dhriti', 'Shula',
  'Ganda', 'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra', 'Siddhi', 'Vyatipata', 'Variyan',
  'Parigha', 'Shiva', 'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti',
];

const MOVABLE_KARANAS_7 = ['Bava', 'Balava', 'Kaulava', 'Taitila', 'Gara', 'Vanija', 'Vishti (Bhadra)'];

export function calculateVedicLunarLimbs(sunLongitudeDeg: number, moonLongitudeDeg: number): VedicLunarLimbResult {
  const sun = normalizeDeg(sunLongitudeDeg);
  const moon = normalizeDeg(moonLongitudeDeg);
  const elongationDeg = round2(normalizeDeg(moon - sun));

  const rawTithiFloat = elongationDeg / 12;
  const tithiZeroIdx = Math.min(29, Math.floor(rawTithiFloat));
  const tithiNumber = tithiZeroIdx + 1;
  const paksha = tithiNumber <= 15 ? 'Shukla Paksha (Waxing)' : 'Krishna Paksha (Waning)';

  let tithiName: string;
  if (tithiNumber === 15) tithiName = 'Purnima (Full Moon)';
  else if (tithiNumber === 30) tithiName = 'Amavasya (New Moon)';
  else tithiName = `${tithiNumber <= 15 ? 'Shukla' : 'Krishna'} ${TITHI_NAMES_15[(tithiNumber - 1) % 15]}`;

  const withinTithiDeg = elongationDeg - tithiZeroIdx * 12;
  const tithiElapsedPct = round2((withinTithiDeg / 12) * 100);
  const degreesToNextTithi = round2(12 - withinTithiDeg);

  const nakSpan = 360 / 27; // 13.3333... deg
  const nakIdx = Math.min(26, Math.floor(moon / nakSpan));
  const withinNak = moon - nakIdx * nakSpan;
  const nakshatraPada = Math.min(4, Math.floor(withinNak / (nakSpan / 4)) + 1);

  const sumDeg = normalizeDeg(moon + sun);
  const yogaIdx = Math.min(26, Math.floor(sumDeg / nakSpan));

  // 60 half-tithis (each 6 deg)
  const karanaHalfIdx = Math.min(59, Math.floor(elongationDeg / 6));
  let karanaName: string;
  if (karanaHalfIdx === 0) karanaName = 'Kimstughna';
  else if (karanaHalfIdx === 57) karanaName = 'Shakuni';
  else if (karanaHalfIdx === 58) karanaName = 'Chatushpada';
  else if (karanaHalfIdx === 59) karanaName = 'Naga';
  else karanaName = MOVABLE_KARANAS_7[(karanaHalfIdx - 1) % 7];

  return {
    elongationDeg,
    paksha,
    tithiNumber,
    tithiName,
    tithiElapsedPct,
    degreesToNextTithi,
    nakshatraNumber: nakIdx + 1,
    nakshatraName: NAKSHATRA_NAMES_27[nakIdx],
    nakshatraPada,
    yogaNumber: yogaIdx + 1,
    yogaName: YOGA_NAMES_27[yogaIdx],
    karanaName,
  };
}

// Tool 7: JSON-LD Structured Data & OpenGraph Snippet Generator
export function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = pad2(now.getMonth() + 1);
  const d = pad2(now.getDate());
  return `${y}-${m}-${d}`;
}

function normalizeDeg(deg: number): number {
  const n = Number(deg) || 0;
  return ((n % 360) + 360) % 360;
}

function pad2(n: number): string {
  return String(Math.floor(n)).padStart(2, '0');
}

function countWords(text: string): number {
  const trimmed = (text || '').trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function parseIsoDate(dateIso: string): Date {
  const parts = (dateIso || '').split('-').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date();
}

function parseTimeToMinutes(hhmm: string, fallback: number): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec((hhmm || '').trim());
  if (!match) return fallback;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h < 0 || h > 23 || m < 0 || m > 59) return fallback;
  return h * 60 + m;
}

function minutesToClock(totalMins: number): string {
  const rounded = Math.round(totalMins) % (24 * 60);
  const hrs24 = Math.floor(rounded / 60);
  const mins = rounded % 60;
  const ampm = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${String(hrs12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${ampm}`;
}
