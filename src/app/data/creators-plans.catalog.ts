export interface WorkedToolExample {
  title: string;
  scenario: string;
  steps: string[];
  takeaway: string;
}

export interface HubToolMeta {
  slug: string;
  title: string;
  badge: string;
  shortDesc: string;
  whyUseful: string;
  howToUse: string[];
  methodology: string[];
  workedExample: WorkedToolExample;
  faqs: { question: string; answer: string }[];
  relatedAppSlug: string;
}

export interface CreatorChannelShowcase {
  key: string;
  name: string;
  handle: string;
  platform: 'YouTube' | 'GitHub';
  url: string;
  niche: string;
  audience: string;
  tagline: string;
  seriesList: string[];
  scheduleCadence: string;
}

export interface CuratedVideoHighlight {
  id: string;
  title: string;
  channelHandle: string;
  channelName: string;
  format: 'Short' | 'Video';
  language: 'English' | 'Hindi / Hinglish';
  niche: string;
  summary: string;
  url: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  badge: string;
  priceLabel: string;
  targetAudience: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaType: 'internal-route' | 'external';
  ctaTarget: string;
  highlighted?: boolean;
}

export interface RoadmapMilestone {
  quarter: string;
  status: 'Shipped' | 'In Progress';
  title: string;
  area: string;
  details: string;
}

export const HUB_TOOLS: HubToolMeta[] = [
  {
    slug: 'youtube-earnings-estimator',
    title: 'YouTube Long-Form & Shorts RPM Estimator',
    badge: 'Creator Finance Calculator',
    shortDesc:
      'Estimate monthly YouTube Partner Program (AdSense for YouTube) earnings across standard 16:9 videos, vertical 9:16 Shorts, India vs Tier-1 audience mixes, and direct brand sponsorships.',
    whyUseful:
      'Generic social revenue calculators apply a single global CPM across every view, producing wildly inaccurate projections for hybrid channels that publish both 16:9 tutorials and 9:16 vertical Shorts. In practice, long-form watch-page auctions pay 15x to 45x more per thousand views than the Shorts feed pool, and advertiser auction density varies sharply between regional Indian entertainment and Tier-1 B2B software audiences. Modeling both tracks side-by-side lets creators plan sustainable production budgets before hiring editors or paying for cloud GPU renders.',
    howToUse: [
      'Enter your expected monthly 16:9 Long-Form Views and monthly 9:16 Shorts Views separately so each format uses its true auction pool math.',
      'Choose your Primary Audience Geography (India-Focused Regional, Mixed Bilingual India + Global, or Tier-1 US/UK/CA/AU) based on YouTube Studio -> Audience -> Top Geographies.',
      'Select your Channel Content Niche to apply advertiser CPC weighting between broad comedy/devotional feeds and high-intent software or finance topics.',
      'Add optional recurring monthly sponsorship income and enter your trailing 365-day Watch Hours or 90-day Shorts Views to audit YouTube Partner Program (YPP) eligibility.',
    ],
    methodology: [
      'Net creator ad revenue is calculated as (Long-Form Views / 1,000) * Calibrated Long RPM + (Shorts Views / 1,000) * Calibrated Shorts RPM, reflecting creator net share after YouTube platform splits.',
      'Long-form YouTube Partner Program watch-page ads pass 55% of net auction revenue to the creator, whereas Shorts feed revenue enters a shared creator pool where ~45% is distributed post music-licensing deductions.',
      'Blended RPM divides combined AdSense payout by total combined views * 1,000 so you can see why a viral Short spike lowers channel-wide average RPM even while total monthly dollars increase.',
      'INR equivalents use a reference USD/INR conversion benchmark (85 INR/USD) before applicable domestic GST or wire-transfer spreads.',
    ],
    workedExample: {
      title: 'A Bilingual Explainer & Animation Channel Month',
      scenario:
        'A channel publishes four 12-minute tech explainer videos generating 45,000 long-form views and twenty vertical Shorts generating 350,000 Shorts views across a Mixed Bilingual audience, plus one $150 tool sponsorship.',
      steps: [
        '45,000 long-form views at a calibrated $4.99 Tech Mixed RPM generate ~$224.55 in watch-page AdSense revenue.',
        '350,000 Shorts views at a calibrated ~$0.10 Shorts RPM add ~$35.00 from the Shorts feed pool.',
        'Adding the $150 direct sponsor brings total monthly channel revenue to ~$409.55 (~₹34,812 INR), proving that 45k long-form views outperform 350k Shorts views by more than 6x in direct ad yield.',
      ],
      takeaway:
        'Use vertical Shorts primarily as top-of-funnel discovery and subscriber velocity, while anchoring channel unit economics on 8+ minute long-form episodes and direct sponsorships.',
    },
    faqs: [
      {
        question: 'Do I need an AdSense-approved website to monetize YouTube channels?',
        answer:
          'No. AdSense for YouTube (YPP) is initiated directly inside YouTube Studio -> Earn once your channel crosses 1,000 subscribers plus either 4,000 valid public watch hours (365 days) or 10 million valid public Shorts views (90 days). Website AdSense under Sites is a separate review track for web publishers.',
      },
      {
        question: 'Why does international English traffic shift RPM so dramatically?',
        answer:
          'Advertiser bid density in US, UK, Canadian, Australian, and German auctions for cloud, SaaS, developer tooling, and financial products routinely clears 4x to 7x higher CPMs than general consumer entertainment inventory.',
      },
      {
        question: 'Why is my YouTube Studio CPM higher than the RPM shown here?',
        answer:
          'CPM measures what advertisers pay per 1,000 monetized playbacks before YouTube’s 45% cut, whereas RPM measures what you actually take home per 1,000 total views (including unmonetized views and ad-blocked sessions).',
      },
    ],
    relatedAppSlug: 'social-analytics',
  },
  {
    slug: 'short-hook-pacing-planner',
    title: 'Comedy & 3D Short Scene Pacing Planner',
    badge: 'AnimStudio Storyboard Tool',
    shortDesc:
      'Design high-retention 15s–60s Shorts with 3-second hook budget checks, spoken WPM timing, character emotion cues, and one-click Story Agent JSON export.',
    whyUseful:
      'Vertical Shorts live or die in the opening 3.5 seconds: if your first line wastes six seconds on polite introductions or throat-clearing exposition, 45%+ of swipe-feed viewers scroll away before the premise lands. Pre-timing spoken dialogue against realistic Hindi, Hinglish, or English voiceover cadence lets writers trim bloated sentences before burning TTS tokens or 3D GPU render minutes.',
    howToUse: [
      'Load either the 3D Hinglish Comedy Skit preset or the Devotional Pauranik Katha preset to inspect a proven multi-beat vertical structure.',
      'Set your voiceover speaking rate in Words Per Minute (135–155 WPM for expressive comedy banter; 115–130 WPM for calm devotional narration).',
      'Edit each beat’s speaker name, facial/vocal emotion tag, spoken dialogue, and 3D camera/stage visual prompt, adding beats as needed.',
      'Verify that Opening Hook Pace stays green (< 3.5s) and Total Runtime stays under 58 seconds, then copy the generated Story Agent JSON.',
    ],
    methodology: [
      'Each beat’s runtime combines spoken word duration (words / (WPM / 60)) with a 0.45-second inter-cut reaction and audio-ducking buffer so FFmpeg xfade transitions never clip the final syllable.',
      'Opening Hook Status classifies Beat 1 into Tight (< 3.5s), Moderate (3.5s–6s), or Slow (> 6s) based on retention telemetry from vertical comedy and katha uploads.',
      'The exported JSON schema matches AnimStudio AI’s deterministic scene contract (sceneNumber, speaker, emotion, narration, visualPrompt, targetSeconds).',
    ],
    workedExample: {
      title: 'Tightening a Sluggish 30-Second Hinglish Comedy Opening',
      scenario:
        'An initial draft opens with a 19-word greeting ("Hello dosto aaj hum dekhenge ki jab ghar mein exam ka result aata hai toh papa kya bolte hain"), taking 8.3 seconds before any conflict begins.',
      steps: [
        'Paste the 19-word opening into Scene 1 at 145 WPM: the planner flags Opening Hook Pace as 8.31s — Slow (> 6s).',
        'Rewrite Scene 1 into an immediate in-media-res accusation: "Beta result link khul gaya, WiFi router kyun chhupa raha hai?" (11 words).',
        'Scene 1 drops to 5.0s (or 3.3s at 8 words), locking viewer curiosity immediately while freeing 5 seconds for a sharper twist punchline in Scene 3.',
      ],
      takeaway:
        'Start vertical stories in the middle of the conflict—never waste Beat 1 explaining what the video is about to show.',
    },
    faqs: [
      {
        question: 'Can I paste this JSON directly into AnimStudio AI without an LLM API key?',
        answer:
          'Yes. Open Story Agent -> Manual JSON Import on studio.keshavsingh.in and paste the exported payload to populate scenes, emotions, and camera prompts with zero external LLM cost.',
      },
      {
        question: 'Why does the calculator add 0.45 seconds per scene beat?',
        answer:
          'Without a 400–500ms breath and visual reaction pad between cuts, rapid multi-speaker TTS tracks sound robotic and FFmpeg cross-fades step on the end of punchlines.',
      },
      {
        question: 'What WPM works best for Devanagari Hindi vs English?',
        answer:
          'Spoken Hindi/Hinglish with comic reaction pauses sounds natural around 140–150 WPM, whereas solemn Sanskrit-inflected Katha storytelling breathes best around 118–128 WPM.',
      },
    ],
    relatedAppSlug: 'animstudio',
  },
  {
    slug: 'panchang-samvat-converter',
    title: 'Vikram Samvat & Sunrise-Anchored Kaal Calculator',
    badge: 'Vedic Calendar Utility',
    shortDesc:
      'Convert any Gregorian date into Vikram Samvat and Shaka Samvat eras and compute exact 8-slice daytime Rahu Kaal, Yamaganda, Gulika Kaal, and Abhijit Muhurat from local Sunrise and Sunset.',
    whyUseful:
      'Static wall calendars and generic websites print fixed 90-minute Rahu Kaal tables (such as 07:30–09:00 AM every Monday) that assume sunrise happens at exactly 06:00 AM and sunset at 06:00 PM all year round. In real Indian geography, summer daylight in northern cities exceeds 13 hours 55 minutes while December daylight shrinks near 10 hours 20 minutes—shifting real planetary kaal boundaries by up to 38 minutes.',
    howToUse: [
      'Pick any Gregorian date (defaults automatically to today’s date) or click a city sunrise/sunset preset such as New Delhi, Varanasi, Mumbai, Ujjain, or Bengaluru.',
      'Enter your exact local Sunrise and Sunset in 24-hour HH:MM format for precise geographic calibration.',
      'Inspect Vikram Samvat (VS) and Shaka Samvat (SE) era years alongside exact daylight length and single-slice duration in minutes.',
      'Read exact local clock windows for Rahu Kaal, Yamaganda Kaal, Gulika Kaal, and midday Abhijit Muhurat.',
    ],
    methodology: [
      'Daytime duration Dinamana = Sunset - Sunrise is divided into 8 equal planetary segments (Ashtama Bhaga). Each weekday maps Rahu, Yamaganda, and Gulika to classical Vedic slice indices.',
      'Rahu Kaal weekday slice sequence (Sun..Sat) follows [8, 2, 7, 5, 6, 4, 3]—the source behind the traditional mnemonic "Mother Saw Father WearingThe Turban Suddenly".',
      'Abhijit Muhurat spans the 8th of 15 daytime Muhurtas (Dinamana / 15), centered symmetrically on local true solar noon (Madhyahna), with traditional Wednesday avoidance noted explicitly.',
      'Vikram Samvat offsets Gregorian years by +57 post-Chaitra Shukla Pratipada (+56 earlier in Jan–March); Shaka Samvat offsets by -78 (-79 pre-Chaitra).',
    ],
    workedExample: {
      title: 'Winter Solstice vs Summer Solstice Monday Rahu Kaal in Delhi',
      scenario:
        'Comparing a December Monday in New Delhi (Sunrise 07:09, Sunset 17:28 -> 619 min daylight) against a June Monday (Sunrise 05:23, Sunset 19:21 -> 838 min daylight).',
      steps: [
        'In December, each 1/8th slice lasts 77.38 minutes, placing Monday Rahu Kaal (Slice 2) from 08:26 AM to 09:44 AM—nearly 44 minutes later than a naive 07:30–09:00 table!',
        'In June, each 1/8th slice stretches to 104.75 minutes, placing Monday Rahu Kaal from 07:08 AM to 08:53 AM.',
        'Solar noon Abhijit Muhurat likewise shifts cleanly with true midpoint rather than sticking to 12:00 PM IST.',
      ],
      takeaway:
        'Always anchor Rahu Kaal, Choghadiya, and Muhurat windows to local Sunrise and Sunset rather than memorized clock constants.',
    },
    faqs: [
      {
        question: 'Why does changing the city at the same IST timezone change Rahu Kaal?',
        answer:
          'All of India shares one civil clock (IST = UTC+05:30, anchored at 82.5°E near Mirzapur), but physical sunrise in Guwahati occurs nearly 65 minutes earlier than sunrise in Dwarka, Gujarat.',
      },
      {
        question: 'Why is Abhijit Muhurat marked differently on Wednesdays?',
        answer:
          'Classical Muhurta treatises (such as Muhurta Chintamani) advise avoiding Abhijit Muhurat on Wednesdays for new auspicious travel or ceremonies despite its solar-noon strength on other weekdays.',
      },
      {
        question: 'How do I check exact lunar Tithi and Nakshatra end times?',
        answer:
          'Use our companion Lunar Tithi & Nakshatra Angle Calculator on /tools/tithi-nakshatra-lunar-phase-calculator or view live city ephemeris tables on panchang.keshavsingh.in.',
      },
    ],
    relatedAppSlug: 'panchang',
  },
  {
    slug: 'tithi-nakshatra-lunar-phase-calculator',
    title: 'Lunar Tithi, Paksha & Nakshatra Angle Explorer',
    badge: 'Vedic Astronomy Tool',
    shortDesc:
      'Compute exact Shukla/Krishna Paksha, Tithi (1–30), % elapsed, degrees remaining, Nakshatra (1–27) with Pada (1–4), Nitya Yoga, and Karana from Nirayana Sun and Moon longitudes.',
    whyUseful:
      'Every limb of the classical 5-part Hindu Panchang derives geometrically from two numbers: Nirayana (sidereal) Solar Longitude and Nirayana Lunar Longitude on the ecliptic circle (0°–360°). Developers building calendar software and students of Jyotisha/astronomy often struggle to visualize how 12° synodic Tithis, 13°20\' sidereal Nakshatras, and 6° Karanas interlock. This explorer makes the exact spherical-ecliptic math interactive.',
    howToUse: [
      'Click an astronomical festival preset (such as Kartik Amavasya / Diwali, Purnima, Shukla Ekadashi, or Maha Shivaratri) or enter any Nirayana Sun and Moon longitude in degrees (0°–360°).',
      'Read the computed Moon–Sun synodic elongation angle (Δλ), active Paksha, Tithi number (1–30), and classical Sanskrit Tithi name.',
      'Check Percentage of Tithi Elapsed and Degrees Remaining until the next Tithi boundary (12° per Tithi).',
      'Inspect the Moon’s sidereal Nakshatra (1–27), Nakshatra Pada (1–4), combined Lunisolar Nitya Yoga (1–27), and half-tithi Karana.',
    ],
    methodology: [
      'Tithi measures synodic lunar phase: Δλ = (λ_Moon - λ_Sun + 360) mod 360. Dividing Δλ by 12° yields Tithi 1..15 (Shukla Paksha waxing) and 16..30 (Krishna Paksha waning, ending in Amavasya at 348°–360°).',
      'Nakshatra divides the 360° sidereal zodiac into 27 equal lunar mansions of 13°20\' (13.3333°), each subdivided into 4 Padas of 3°20\' (3.3333°) matching Navamsha quarters.',
      'Nitya Yoga sums sidereal longitudes: ((λ_Moon + λ_Sun) mod 360) / 13.3333°, indexing the 27 classical Yogas from Vishkumbha to Vaidhriti.',
      'Karana splits each 12° Tithi into two 6° halves (60 Karanas per lunar month: 4 fixed Karanas around Amavasya/Pratipada and 7 repeating movable Karanas, where Vishti corresponds to Bhadra).',
    ],
    workedExample: {
      title: 'Verifying Dev Uthani (Prabodhini) Shukla Ekadashi Geometry',
      scenario:
        'Suppose Nirayana Sun stands in Tula/Vrischika at 208.40° and Nirayana Moon reaches Kumbha at 334.40° at local sunrise.',
      steps: [
        'Moon minus Sun elongation Δλ = (334.40° - 208.40°) = 126.00°.',
        'Dividing 126.00° by 12° equals 10.50 -> Tithi index floor(10.5) + 1 = 11 (Shukla Ekadashi), exactly 50% elapsed with 6.00° remaining.',
        'Moon at 334.40° / 13.3333° = 25.08 -> 26th Nakshatra (Uttara Bhadrapada, Pada 1), while Karana index floor(126 / 6) = 21 -> Vishti/Vanija boundary.',
      ],
      takeaway:
        'Because the Moon’s elliptical orbit varies between ~11.8°/day (apogee) and ~15.4°/day (perigee), 6.0° remaining translates to ~9.3–12.2 hours depending on instantaneous lunar velocity.',
    },
    faqs: [
      {
        question: 'What is the difference between Tropical (Sayana) and Sidereal (Nirayana) longitude?',
        answer:
          'Western ephemerides report Tropical longitudes measured from the precessing vernal equinox, whereas Indian Panchangs subtract Lahiri Chitrapaksha Ayanamsa (~24.2° in 2026) to anchor 0° Mesha to fixed star Spica (Chitra). Note that Tithi (λ_Moon - λ_Sun) is identical in both systems because Ayanamsa cancels out in subtraction, while Nakshatra and Yoga require Nirayana longitudes!',
      },
      {
        question: 'Why can a Tithi be skipped (Kshaya) or repeated (Adhika) on civil calendars?',
        answer:
          'A Tithi spans 12° of Moon–Sun separation, taking anywhere from ~19.5 hours (near lunar perigee) to ~26.8 hours (near apogee). If a short 20-hour Tithi begins after today’s sunrise and ends before tomorrow’s sunrise, no sunrise sees it as Udaya Tithi (Kshaya Tithi).',
      },
    ],
    relatedAppSlug: 'panchang',
  },
];

export const CREATOR_CHANNELS: CreatorChannelShowcase[] = [
  {
    key: 'keshavsinghworld',
    name: 'Keshav Singh World',
    handle: '@keshavsinghworld',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@keshavsinghworld',
    niche: 'Behind the Scenes of My Apps & Creator Tools',
    audience: 'Creators and curious viewers',
    tagline: 'How my apps came to be, new features as they launch, and experiments with video-making tools.',
    seriesList: [
      'Walkthroughs of my apps for families, schools and creators',
      'Automated Video Studio & Creator Tooling Experiments',
      'New feature launches and behind-the-scenes builds',
    ],
    scheduleCadence: 'Whenever something new launches',
  },
  {
    key: 'omkarshivbhakti',
    name: 'Omkar Shiv Bhakti',
    handle: '@OmkarShivBhakti',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@OmkarShivBhakti',
    niche: 'Devotional 3D Animations, Pauranik Kathas & Panchang Briefings',
    audience: 'Hindi & Global Cultural Families',
    tagline: 'Source-checked Pauranik kathas, daily Hindu Panchang explainers, Aaj Ka Itihaas, and 3D devotional storytelling.',
    seriesList: [
      'Daily Vedic Katha & Moral Teachings (3D Animated)',
      'Today in History (Aaj Ka Itihaas) & Festival Significance',
      'Sacred Mantras, Temple Darshan & Vrat Guides',
    ],
    scheduleCadence: 'Daily Shorts + evening Katha features',
  },
  {
    key: 'keshav-anim-ff',
    name: 'KESHAV-ANIM-FF',
    handle: '@KESHAV-ANIM-FF',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@KESHAV-ANIM-FF',
    niche: '3D Comedy Shorts, Character Reaction Skits & Multi-Joke Reels',
    audience: 'Hinglish & Visual Comedy Viewers Worldwide',
    tagline: 'Original 3D animated character comedy, situational misunderstandings, exaggerated double-takes & kinetic Shorts.',
    seriesList: [
      'Funny Situations & Escalation Compilations',
      '3D Expressive Character Reaction Skits',
      'Motion-Copy Character & Backdrop Transformations',
    ],
    scheduleCadence: 'High-frequency Shorts & weekend compilations',
  },
];

export const CURATED_VIDEOS: CuratedVideoHighlight[] = [
  {
    id: 'harishchandra-katha',
    title: 'Satya Ki Vijay: Raja Harishchandra & Maharshi Vishwamitra',
    channelHandle: '@OmkarShivBhakti',
    channelName: 'Omkar Shiv Bhakti',
    format: 'Video',
    language: 'Hindi / Hinglish',
    niche: '3D Vedic Katha',
    summary: 'Multi-character dialogue dramatization produced via AnimStudio AI Story Agent with sunrise temple lighting and verified scripture citations.',
    url: 'https://www.youtube.com/@OmkarShivBhakti',
  },
  {
    id: 'panchang-daily-reel',
    title: 'Daily Panchang Brief: Tithi, Nakshatra & Rahu Kaal Alerts',
    channelHandle: '@OmkarShivBhakti',
    channelName: 'Omkar Shiv Bhakti',
    format: 'Short',
    language: 'Hindi / Hinglish',
    niche: 'Panchang & Culture',
    summary: 'Automated sunrise-checked daily cultural update linking viewers safely to full multi-city tables on panchang.keshavsingh.in.',
    url: 'https://www.youtube.com/@OmkarShivBhakti',
  },
  {
    id: 'comedy-escalation-3d',
    title: 'Funny Level 1 to Level 5: Exam Result at Home (3D Comedy)',
    channelHandle: '@KESHAV-ANIM-FF',
    channelName: 'KESHAV-ANIM-FF',
    format: 'Short',
    language: 'Hindi / Hinglish',
    niche: '3D Comedy Shorts',
    summary: 'Fast-paced 3D cartoon skit featuring jaw-drop double-take reaction physics, custom comedic SFX, and Motion Copy stage animation.',
    url: 'https://www.youtube.com/@KESHAV-ANIM-FF',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'community-free',
    name: 'Ecosystem Explorer',
    badge: 'Open Community Access',
    priceLabel: 'Free Forever ($0)',
    targetAudience: 'Readers, students, devotees & independent creators',
    description:
      'Use every free calculator on keshavsingh.in, the daily Hindu Panchang, and public Pratiyogita results without signing up.',
    features: [
      'All free calculators on keshavsingh.in',
      'Daily Vedic Panchang, Festivals & Aaj Ka Itihaas without login',
      'Join live YouTube quizzes on Pratiyogita',
      'Draft story scripts in AnimStudio AI',
    ],
    ctaLabel: 'Launch Interactive Tools',
    ctaType: 'internal-route',
    ctaTarget: '/tools',
  },
  {
    id: 'creator-member',
    name: 'Creator & Family Member',
    badge: 'Most Active Creators',
    priceLabel: 'Approved Ecosystem Account',
    targetAudience: 'Video creators, editors, educators & school coordinators',
    description:
      'One verified account across my apps, unlocking saved AnimStudio projects, channel stats, shared family accounts and school tournament dashboards.',
    features: [
      'One secure sign-in for every app',
      'Saved AnimStudio projects and scheduled uploads',
      'Shared household accounts in Ghar Ledger for the whole family',
      'School coordination on Pratiyogita',
      'Early access to new AnimStudio features',
    ],
    ctaLabel: 'Request Creator Membership',
    ctaType: 'internal-route',
    ctaTarget: '/contact',
    highlighted: true,
  },
  {
    id: 'sponsor-partner',
    name: 'Community Patron & Partner',
    badge: 'Grassroots Sponsorship',
    priceLabel: 'Custom / UPI Verified Support',
    targetAudience: 'Local tournament sponsors, brands & collaborators',
    description:
      'Sponsor school exams and sports tournaments on Pratiyogita, or partner with me on a creator series.',
    features: [
      'Transparent UPI contribution flow with verified public acknowledgment on Pratiyogita',
      'Sponsored olympiad categories or student prize pools at city and district tiers',
      'Co-produced creator videos, arranged through the contact page',
      'Listed supporter recognition, with no pop-ups',
    ],
    ctaLabel: 'Discuss Sponsorship or Collaboration',
    ctaType: 'internal-route',
    ctaTarget: '/contact',
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    quarter: 'Release v1.0 · Q3 2026',
    status: 'Shipped',
    title: 'One sign-in for every app, in English and Hindi',
    area: 'All apps',
    details:
      'One secure account now works across all my apps, and every app can be switched between English and Hindi.',
  },
  {
    quarter: 'Release v1.4 · Oct 2026',
    status: 'Shipped',
    title: 'Panchang for your own city & live YouTube quizzes',
    area: 'Panchang + Pratiyogita',
    details:
      'panchang.keshavsingh.in now calculates tithi, nakshatra and muhurat for your city, and Pratiyogita can run live quizzes during YouTube streams.',
  },
  {
    quarter: 'Release v2.0 · Nov 2026',
    status: 'Shipped',
    title: 'New keshavsingh.in home & AnimStudio Motion Copy',
    area: 'keshavsingh.in + AnimStudio AI',
    details:
      'Moved my CV to portfolio.keshavsingh.in, launched this home page with free calculators, and added Motion Copy to AnimStudio for animating 3D characters.',
  },
  {
    quarter: 'Active Track · Late 2026',
    status: 'In Progress',
    title: 'Bilingual Voice Synthesis & District School Olympiad Scoreboards',
    area: 'Creator & Community',
    details:
      'More natural Hindi and English voices in AnimStudio AI, and district-wide leaderboards in Pratiyogita.',
  },
];
