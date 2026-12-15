import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { panchangTerm } from '../../data/panchang-terms';
import { I18nHubService } from '../../services/i18n-hub.service';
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
    textHi: 'चंद्र दिवस। चंद्रमा जब भी सूर्य से 12° और आगे निकलता है, एक नई तिथि शुरू होती है, इसलिए एक चंद्र मास में 30 तिथियाँ होती हैं। चंद्रमा की गति घटती-बढ़ती रहती है, इसलिए एक तिथि लगभग 19 से 26 घंटे तक की हो सकती है, और वह शायद ही कभी आधी रात या सूर्योदय पर शुरू होती है।',
    text: 'The lunar day. Every time the Moon moves 12° further ahead of the Sun, a new tithi begins, so a lunar month has 30 tithis. Because the Moon speeds up and slows down, a tithi can last anywhere from about 19 to 26 hours, and it rarely starts at midnight or sunrise.',
  },
  {
    name: 'Vaar', hindi: 'वार', icon: 'sun' as const,
    textHi: 'सप्ताह का दिन, रविवार से शनिवार तक। पंचांग में दिन एक सूर्योदय से अगले सूर्योदय तक चलता है, आधी रात से नहीं; इसीलिए सूर्योदय से पहले सुबह-सुबह की कोई घटना पिछले वार में ही गिनी जाती है।',
    text: 'The weekday, Sunday (Ravivaar) to Saturday (Shanivaar). In the Panchang a day runs from one sunrise to the next, not from midnight, which is why an early-morning event before sunrise still belongs to the previous vaar.',
  },
  {
    name: 'Nakshatra', hindi: 'नक्षत्र', icon: 'sparkles' as const,
    textHi: 'वह तारा-समूह जिससे चंद्रमा गुज़र रहा है। आकाश को 13°20′ के 27 नक्षत्रों में बाँटा गया है, अश्विनी से रेवती तक, और हर नक्षत्र के चार हिस्से होते हैं जिन्हें पद कहते हैं। चंद्रमा हर नक्षत्र में लगभग एक दिन रहता है, इसलिए आपका जन्म नक्षत्र आपके जन्म के समय चंद्रमा की स्थिति है।',
    text: 'The star group the Moon is passing through. The sky is divided into 27 nakshatras of 13°20′ each, from Ashwini to Revati, and each has four quarters called padas. The Moon spends roughly a day in each one, so your birth nakshatra is the Moon’s position when you were born.',
  },
  {
    name: 'Yoga', hindi: 'योग', icon: 'heart' as const,
    textHi: 'सूर्य और चंद्रमा की स्थितियों को जोड़कर बनने वाला मेल, जिसे फिर 27 भागों में बाँटा जाता है। सिद्धि, शुभ और सौभाग्य जैसे नाम शुभ माने जाते हैं, जबकि व्यतीपात और वैधृति में परंपरागत रूप से नई शुरुआत से बचा जाता है।',
    text: 'A combination of the Sun’s and Moon’s positions added together, again split into 27 parts. Names such as Siddhi, Shubha and Saubhagya are considered favourable, while Vyatipata and Vaidhriti are traditionally avoided for new beginnings.',
  },
  {
    name: 'Karana', hindi: 'करण', icon: 'clock' as const,
    textHi: 'तिथि का आधा भाग, इसलिए हर तिथि में दो करण और एक महीने में 60 करण होते हैं। कुल 11 करण हैं: सात जो महीने भर दोहराए जाते हैं और चार स्थिर, जो अमावस्या के आसपास आते हैं। विष्टि, जिसे भद्रा भी कहते हैं, वह करण है जिसे ज़्यादातर लोग कोई ज़रूरी काम शुरू करने से पहले देखते हैं।',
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
        <nav class="breadcrumb" [attr.aria-label]="i18n.t('ui.breadcrumb')"><a routerLink="/">{{ i18n.t('nav.home') }}</a> <span class="sep" aria-hidden="true">/</span> <span aria-current="page">{{ i18n.t('nav.panchangGuide') }}</span></nav>
        <span class="eyebrow">{{ i18n.t('guide.eyebrow') }}</span>
        <h1>{{ i18n.t('guide.title') }}</h1>
        <p class="lead">{{ i18n.t('guide.lead') }}</p>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>“पंचांग” का अर्थ</h2>
        <p>
          <em>पंच</em> का अर्थ है पाँच और <em>अंग</em> का अर्थ है हिस्सा, इसलिए पंचांग सूर्य और चंद्रमा से जुड़ी पाँच जानकारियों से बना कैलेंडर है।
          दादा-दादी इसे पढ़कर विवाह, गृह प्रवेश और पूजा के दिन चुनते थे, और जानते थे कि कोई व्रत या त्योहार कब पड़ता है। आज ज़्यादातर लोग इसे
          फ़ोन पर ही देख लेते हैं, लेकिन पाँचों अंग आज भी वही हैं।
        </p>
      } @else {
        <h2>What “Panchang” means</h2>
        <p>
          <em>Panch</em> means five and <em>ang</em> means limb, so a Panchang is a calendar built from five pieces of information about
          the Sun and the Moon. Grandparents read it to pick days for weddings, griha pravesh and puja, and to know when a vrat or festival
          falls. Today most people simply check it on a phone, but the five limbs are still the same.
        </p>
      }
      </div>
      <div class="container limbs">
        @for (l of limbs; track l.name; let i = $index) {
          <article class="card limb">
            <span class="num">{{ i + 1 }}</span>
            <span class="icon-chip" [style.background]="'linear-gradient(135deg,#ea580c,#db2777)'"><app-icon [name]="l.icon" [size]="20" /></span>
            @if (i18n.isHindi()) {
              <h3>{{ l.hindi }}</h3>
              <p>{{ l.textHi }}</p>
            } @else {
              <h3>{{ l.name }}</h3>
              <p>{{ l.text }}</p>
            }
          </article>
        }
      </div>
    </section>

    <!-- Interactive tithi explorer -->
    <section class="section alt-band">
      <div class="container explorer">
        <div class="prose">
          <span class="eyebrow">{{ i18n.t('guide.tryIt') }}</span>
          <h2>{{ i18n.t('guide.moonTitle') }}</h2>
          <p>{{ i18n.t('guide.moonText') }}</p>
          <label class="slider">
            <span>{{ i18n.t('guide.ahead') }} <strong>{{ i18n.num(angle()) }}°</strong></span>
            <input type="range" min="0" max="359" step="1" [value]="angle()" (input)="setAngle($event)" [attr.aria-label]="i18n.t('guide.angleAria')" />
          </label>
          <div class="presets">
            <button type="button" class="pill-btn" (click)="angle.set(354)">{{ term('Amavasya') }}</button>
            <button type="button" class="pill-btn" (click)="angle.set(42)">{{ term('Chaturthi') }}</button>
            <button type="button" class="pill-btn" (click)="angle.set(126)">{{ term('Ekadashi') }}</button>
            <button type="button" class="pill-btn" (click)="angle.set(174)">{{ term('Purnima') }}</button>
            <button type="button" class="pill-btn" (click)="angle.set(306)">{{ term('Krishna Ekadashi') }}</button>
          </div>
        </div>
        <div class="card moon-card" aria-live="polite">
          <svg viewBox="0 0 200 200" width="200" height="200" role="img" [attr.aria-label]="i18n.tp('guide.litAria', { n: i18n.num(lit()) })">
            <circle cx="100" cy="100" r="80" class="moon-dark" />
            <path [attr.d]="moonPath()" class="moon-lit" />
          </svg>
          <p class="tithi-name">{{ term(tithi().name) }}</p>
          <p class="muted">{{ i18n.tp('guide.tithiLine', { paksha: term(tithi().paksha), n: i18n.num(tithi().number), lit: i18n.num(lit()) }) }}</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>शुक्ल पक्ष और कृष्ण पक्ष</h2>
        <p>
          हर चंद्र मास के 15-15 तिथियों के दो हिस्से होते हैं। <strong>शुक्ल पक्ष</strong> उजला पखवाड़ा है, अमावस्या के अगले दिन से
          पूर्णिमा तक, जब चंद्रमा बढ़ता है। <strong>कृष्ण पक्ष</strong> अँधेरा पखवाड़ा है, पूर्णिमा के अगले दिन से फिर अमावस्या तक।
          इसीलिए “एकादशी” के साथ हमेशा पक्ष बताना पड़ता है: हर महीने एक शुक्ल एकादशी और एक कृष्ण एकादशी होती है।
        </p>
        <p>
          उत्तर भारत में महीना ज़्यादातर पूर्णिमा पर ख़त्म होता है (<em>पूर्णिमांत</em> पद्धति), जबकि गुजरात, महाराष्ट्र और दक्षिण भारत के
          बड़े हिस्से में अमावस्या पर (<em>अमांत</em>)। तिथियाँ एक जैसी रहती हैं; केवल कृष्ण पक्ष के महीने का नाम बदलता है। इसीलिए एक ही दिन
          किसी परिवार के लिए “कार्तिक कृष्ण एकादशी” और दूसरे के लिए “आश्विन कृष्ण एकादशी” हो सकता है।
        </p>

        <h2>सूर्योदय के समय की तिथि क्यों मायने रखती है</h2>
        <p>
          तिथि किसी भी घंटे शुरू हो सकती है, इसलिए पंचांग हर दिन का नाम उस तिथि पर रखता है जो स्थानीय सूर्योदय के समय चल रही हो, जिसे
          <em>उदया तिथि</em> कहते हैं। कभी-कभी कोई छोटी तिथि एक सूर्योदय के बाद शुरू होकर अगले सूर्योदय से पहले ख़त्म हो जाती है, इसलिए वह
          किसी सूर्योदय को नहीं छूती और “छूट” जाती है (<em>क्षय</em> तिथि)। कोई लंबी तिथि दो सूर्योदय तक फैल सकती है (<em>वृद्धि</em> तिथि)।
          इसीलिए कोई त्योहार दो शहरों में अलग-अलग तारीख़ों पर पड़ सकता है, और पंचांग देखते समय आपका अपना शहर मायने रखता है।
        </p>

        <h2>राहु काल, यमगंड और गुलिक</h2>
        <p>
          सूर्योदय से सूर्यास्त तक के समय को आठ बराबर हिस्सों में बाँटा जाता है। हर वार को इनमें से एक हिस्सा राहु काल होता है, लगभग डेढ़
          घंटे का समय, जिसमें परिवार नया काम, यात्रा या ख़रीदारी शुरू करने से बचते हैं। यमगंड और गुलिक काल भी इसी तरह निकाले जाते हैं, हर
          दिन के लिए अलग हिस्से से। ये आपके सूर्योदय और सूर्यास्त पर निर्भर करते हैं, इसलिए घड़ी का समय आपके शहर और मौसम के साथ बदलता है।
        </p>
      } @else {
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
      }
      </div>
      <div class="container">
        <div class="card rahu">
          <div class="rahu-head"><strong>{{ i18n.t('guide.rahuQ') }}</strong><span class="muted small">{{ i18n.t('guide.rahuHint') }}</span></div>
          @for (d of weekdays; track d; let i = $index) {
            <div class="rahu-row">
              <span class="day">{{ term(d) }}</span>
              <div class="bar">
                @for (p of parts; track p) {
                  <span class="part" [class.rahu-part]="p === rahuPart[i]"></span>
                }
              </div>
            </div>
          }
          <p class="muted small">{{ i18n.t('guide.rahuExample') }}</p>
        </div>
      </div>
    </section>

    <section class="section alt-band">
      <div class="container prose">
@if (i18n.isHindi()) {
        <h2>चौघड़िया, अभिजित और ब्रह्म मुहूर्त</h2>
        <p>
          <strong>चौघड़िया</strong> दिन और रात दोनों को आठ-आठ हिस्सों में बाँटता है। इनमें से चार को काम शुरू करने के लिए अच्छा माना जाता
          है: <em>अमृत</em>, <em>शुभ</em>, <em>लाभ</em> और <em>चर</em>। तीन से आमतौर पर बचा जाता है: <em>उद्वेग</em>, <em>रोग</em> और
          <em>काल</em>। गुजरात और राजस्थान में दुकानदार अक्सर नए बही-खाते लाभ या अमृत चौघड़िया में खोलते हैं, और परिवार यात्रा पर निकलने
          का समय चुनने के लिए इसका उपयोग करते हैं।
        </p>
        <p>
          <strong>अभिजित मुहूर्त</strong> स्थानीय दोपहर के आसपास लगभग 48 मिनट का समय है, जिसे ज़्यादातर दिनों में शुभ माना जाता है।
          <strong>ब्रह्म मुहूर्त</strong> सूर्योदय से लगभग डेढ़ घंटा पहले का समय है, जो परंपरागत रूप से प्रार्थना, ध्यान और पढ़ाई के लिए रखा
          जाता है।
        </p>

        <h2>विक्रम संवत और हिंदू महीना</h2>
        <p>
          उत्तर भारत के ज़्यादातर पंचांगों पर छपा वर्ष <strong>विक्रम संवत</strong> है, जो ग्रेगोरियन वर्ष से लगभग 57 साल आगे चलता है।
          भारत के राष्ट्रीय कैलेंडर में उपयोग होने वाला <strong>शक संवत</strong> 78 साल पीछे चलता है। बारह चंद्र महीने लगभग 354 दिन के
          होते हैं, यानी सौर वर्ष से लगभग 11 दिन कम। ऋतुओं के साथ तालमेल बनाए रखने के लिए लगभग हर तीन साल में एक अतिरिक्त महीना जोड़ा
          जाता है, जिसे <strong>अधिक मास</strong> कहते हैं। इसीलिए दीवाली या होली एक साल से दूसरे साल तक तीन हफ़्ते तक खिसक सकती है।
        </p>

        <h2>सब कुछ एक साथ</h2>
        <p>पंचांग की एक आम पंक्ति ऐसी दिखती है, और यह आपको यह बताती है:</p>
        <ul>
          <li><strong>“मार्गशीर्ष कृष्ण द्वादशी रात 12:54 तक”</strong>: यह अँधेरे पखवाड़े का 12वाँ चंद्र दिवस है, और अगली तिथि आधी रात के बाद शुरू होगी।</li>
          <li><strong>“नक्षत्र चित्रा सुबह 11:50 तक”</strong>: आज सुबह चंद्रमा चित्रा में है और दोपहर से पहले स्वाति में चला जाएगा।</li>
          <li><strong>“राहु काल सुबह 9:35 – 10:54”</strong>: आज इस समय में कुछ नया शुरू करने से बचें।</li>
          <li><strong>“अभिजित दोपहर 11:51 – 12:32”</strong>: आज कुछ शुरू करना हो तो यह अच्छा समय है।</li>
        </ul>
        <p>
          आपको यह सब ख़ुद निकालने की ज़रूरत नहीं है। मेरा <a href="https://panchang.keshavsingh.in" target="_blank" rel="noopener noreferrer">पंचांग ऐप</a>
          आपके अपने शहर के लिए यह गणना करता है, और इस साइट का होम पेज आज का पंचांग लाइव दिखाता है।
        </p>

        <div class="cta-row">
          <a routerLink="/" fragment="today" class="btn btn-primary btn-sm">{{ i18n.t('home.hero.ctaToday') }}</a>
          <a routerLink="/festivals" class="btn btn-outline btn-sm">{{ i18n.t('home.learn.festTitle') }}</a>
          <a routerLink="/tools/tithi-nakshatra-lunar-phase-calculator" class="btn btn-outline btn-sm">तिथि और नक्षत्र कैलकुलेटर</a>
        </div>
      } @else {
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
      }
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
  readonly i18n = inject(I18nHubService);

  term(name: string): string {
    return panchangTerm(name, this.i18n.locale());
  }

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
