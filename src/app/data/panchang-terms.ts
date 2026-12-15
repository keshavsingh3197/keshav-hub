import type { HubLocale } from '../services/i18n-hub.service';

/**
 * Hindi (Devanagari) names for the Panchang vocabulary the calculators and guides produce in English:
 * weekdays, paksha, tithis, nakshatras, yogas and karanas. Used to show each limb in the visitor's
 * language without touching the maths in tools-math.ts.
 */
const TERMS_HI: Record<string, string> = {
  // Weekdays
  Sunday: 'रविवार',
  Monday: 'सोमवार',
  Tuesday: 'मंगलवार',
  Wednesday: 'बुधवार',
  Thursday: 'गुरुवार',
  Friday: 'शुक्रवार',
  Saturday: 'शनिवार',
  // Paksha
  Shukla: 'शुक्ल',
  Krishna: 'कृष्ण',
  'Shukla Paksha': 'शुक्ल पक्ष',
  'Krishna Paksha': 'कृष्ण पक्ष',
  'Shukla Paksha (Waxing)': 'शुक्ल पक्ष (बढ़ता चंद्र)',
  'Krishna Paksha (Waning)': 'कृष्ण पक्ष (घटता चंद्र)',
  // Tithis
  Pratipada: 'प्रतिपदा',
  Dwitiya: 'द्वितीया',
  Tritiya: 'तृतीया',
  Chaturthi: 'चतुर्थी',
  Panchami: 'पंचमी',
  Shashthi: 'षष्ठी',
  Saptami: 'सप्तमी',
  Ashtami: 'अष्टमी',
  Navami: 'नवमी',
  Dashami: 'दशमी',
  Ekadashi: 'एकादशी',
  Dwadashi: 'द्वादशी',
  Trayodashi: 'त्रयोदशी',
  Chaturdashi: 'चतुर्दशी',
  Purnima: 'पूर्णिमा',
  Amavasya: 'अमावस्या',
  'Purnima (Full Moon)': 'पूर्णिमा (पूरा चाँद)',
  'Amavasya (New Moon)': 'अमावस्या (नया चाँद)',
  // Nakshatras
  Ashwini: 'अश्विनी',
  Bharani: 'भरणी',
  Krittika: 'कृत्तिका',
  Rohini: 'रोहिणी',
  Mrigashira: 'मृगशिरा',
  Ardra: 'आर्द्रा',
  Punarvasu: 'पुनर्वसु',
  Pushya: 'पुष्य',
  Ashlesha: 'आश्लेषा',
  Magha: 'मघा',
  'Purva Phalguni': 'पूर्व फाल्गुनी',
  'Uttara Phalguni': 'उत्तर फाल्गुनी',
  Hasta: 'हस्त',
  Chitra: 'चित्रा',
  Swati: 'स्वाति',
  Vishakha: 'विशाखा',
  Anuradha: 'अनुराधा',
  Jyeshtha: 'ज्येष्ठा',
  Mula: 'मूल',
  'Purva Ashadha': 'पूर्वाषाढ़ा',
  'Uttara Ashadha': 'उत्तराषाढ़ा',
  Shravana: 'श्रवण',
  Dhanishta: 'धनिष्ठा',
  Shatabhisha: 'शतभिषा',
  'Purva Bhadrapada': 'पूर्व भाद्रपद',
  'Uttara Bhadrapada': 'उत्तर भाद्रपद',
  Revati: 'रेवती',
  // Yogas
  Vishkumbha: 'विष्कुम्भ',
  Priti: 'प्रीति',
  Ayushman: 'आयुष्मान',
  Saubhagya: 'सौभाग्य',
  Shobhana: 'शोभन',
  Atiganda: 'अतिगंड',
  Sukarma: 'सुकर्मा',
  Dhriti: 'धृति',
  Shula: 'शूल',
  Ganda: 'गंड',
  Vriddhi: 'वृद्धि',
  Dhruva: 'ध्रुव',
  Vyaghata: 'व्याघात',
  Harshana: 'हर्षण',
  Vajra: 'वज्र',
  Siddhi: 'सिद्धि',
  Vyatipata: 'व्यतीपात',
  Variyan: 'वरीयान',
  Parigha: 'परिघ',
  Shiva: 'शिव',
  Siddha: 'सिद्ध',
  Sadhya: 'साध्य',
  Shubha: 'शुभ',
  Brahma: 'ब्रह्म',
  Indra: 'इंद्र',
  Vaidhriti: 'वैधृति',
  // Karanas
  Bava: 'बव',
  Balava: 'बालव',
  Kaulava: 'कौलव',
  Taitila: 'तैतिल',
  Gara: 'गर',
  Vanija: 'वणिज',
  'Vishti (Bhadra)': 'विष्टि (भद्रा)',
  Kimstughna: 'किंस्तुघ्न',
  Shakuni: 'शकुनि',
  Chatushpada: 'चतुष्पद',
  Naga: 'नाग',
};

/**
 * A Panchang term in the visitor's language. Whole phrases are looked up first, then
 * "Shukla Ekadashi"-style pairs word by word; anything unknown is returned unchanged.
 */
export function panchangTerm(term: string, locale: HubLocale): string {
  if (locale !== 'hi' || !term) return term;
  if (TERMS_HI[term]) return TERMS_HI[term];
  const parts = term.split(' ');
  if (parts.every((p) => TERMS_HI[p])) return parts.map((p) => TERMS_HI[p]).join(' ');
  return term;
}

export function hasHindiTerm(term: string): boolean {
  return term in TERMS_HI;
}

const MONTHS_HI: Record<string, string> = {
  Chaitra: 'चैत्र',
  Vaishakha: 'वैशाख',
  Jyeshtha: 'ज्येष्ठ',
  Ashadha: 'आषाढ़',
  Shravana: 'श्रावण',
  Bhadrapada: 'भाद्रपद',
  Ashvina: 'आश्विन',
  Ashwin: 'आश्विन',
  Kartika: 'कार्तिक',
  Kartik: 'कार्तिक',
  Margashirsha: 'मार्गशीर्ष',
  Agrahayana: 'अग्रहायण',
  Pausha: 'पौष',
  Magha: 'माघ',
  Phalguna: 'फाल्गुन',
};

/** Lunar month name (Chaitra…Phalguna) in the visitor's language; "Adhika"/"Nija" prefixes are kept readable. */
export function monthTerm(name: string, locale: HubLocale): string {
  if (locale !== 'hi' || !name) return name;
  return name
    .split(' ')
    .map((w) => MONTHS_HI[w] ?? ({ Adhika: 'अधिक', Adhik: 'अधिक', Nija: 'निज' } as Record<string, string>)[w] ?? w)
    .join(' ');
}

const CHOGHADIYA_HI: Record<string, { short: string; full: string }> = {
  Udveg: { short: 'उद्वेग', full: 'उद्वेग (यात्रा / सावधानी)' },
  Char: { short: 'चर', full: 'चर (गतिशील / यात्रा)' },
  Labh: { short: 'लाभ', full: 'लाभ (लाभ / आरंभ)' },
  Amrit: { short: 'अमृत', full: 'अमृत (सर्वश्रेष्ठ)' },
  Kaal: { short: 'काल', full: 'काल (हानि / बचें)' },
  Shubh: { short: 'शुभ', full: 'शुभ (मंगलकारी)' },
  Rog: { short: 'रोग', full: 'रोग (स्वास्थ्य में सावधानी)' },
};

/** Choghadiya slot name such as "Amrit (Nectar / Best)" as a short or full label in the visitor's language. */
export function choghadiyaTerm(name: string, locale: HubLocale, form: 'short' | 'full'): string {
  const first = (name ?? '').split(' ')[0];
  if (locale !== 'hi') return form === 'short' ? first : name;
  const hi = CHOGHADIYA_HI[first];
  if (!hi) return form === 'short' ? first : name;
  return hi[form];
}

const RASHI_HI: Record<string, string> = {
  Mesha: 'मेष',
  Vrishabha: 'वृषभ',
  Mithuna: 'मिथुन',
  Karka: 'कर्क',
  Karkata: 'कर्क',
  Simha: 'सिंह',
  Kanya: 'कन्या',
  Tula: 'तुला',
  Vrischika: 'वृश्चिक',
  Vrishchika: 'वृश्चिक',
  Dhanu: 'धनु',
  Makara: 'मकर',
  Kumbha: 'कुंभ',
  Meena: 'मीन',
};

/** Rashi such as "Dhanu (Sagittarius)": Hindi shows just the Devanagari name. */
export function rashiTerm(name: string, locale: HubLocale): string {
  if (locale !== 'hi' || !name) return name;
  return RASHI_HI[name.split(' ')[0]] ?? name;
}
