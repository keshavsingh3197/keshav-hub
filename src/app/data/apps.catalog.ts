export interface AppFaqItem {
  question: string;
  answer: string;
}

export interface EcosystemAppDetail {
  slug: string;
  key: string;
  name: string;
  badge: string;
  category: 'Creator & Media' | 'Culture & Knowledge' | 'Community & Family' | 'Engineering & Career';
  audience: 'Families' | 'Students & Schools' | 'Creators' | 'About Me';
  url: string;
  ctaLabel: string;
  shortTagline: string;
  summary: string;
  whoItIsFor: string;
  highlights: string[];
  capabilities: string[];
  workflows: { title: string; detail: string }[];
  privacyAndTrust: string;
  relatedToolSlug?: string;
  embedPlayUrl?: string;
  faqs: AppFaqItem[];
}

export const ECOSYSTEM_APPS: EcosystemAppDetail[] = [
  {
    slug: 'animstudio',
    key: 'studio',
    name: 'AnimStudio AI',
    badge: 'Make Shorts and story videos',
    category: 'Creator & Media',
    audience: 'Creators',
    url: 'https://studio.keshavsingh.in',
    ctaLabel: 'Open AnimStudio AI',
    shortTagline: 'Turn your stories, katha and jokes into finished Shorts and YouTube videos.',
    summary:
      'I built AnimStudio AI for people who tell stories on YouTube, whether that is a daily katha, a funny short or a simple explainer. Instead of hoping one prompt gets everything right, you write the story scene by scene, give each character a voice and a mood, watch a preview, and fix just the line you want. When the video looks right, you choose a time and it goes to your channel, but only after you say yes.',
    whoItIsFor: 'Storytellers, devotional and katha creators, animation hobbyists and small teams who make videos in Hindi and English.',
    highlights: [
      'Write your story scene by scene and preview it',
      'Give each character a voice and an emotion',
      'Schedule your finished video to YouTube after you approve it',
    ],
    capabilities: [
      'A simple timeline where you can trim scenes, add music and smooth transitions.',
      'A story helper that checks your katha against its source and tags each character with an emotion.',
      'A comedy corner with ready-made 30 and 60 second formats for funny stories.',
      'Motion Copy, which lets your 3D characters copy the movement from another video.',
      'A daily posting planner that lines up Panchang timings and "Aaj Ka Itihaas" with your upload schedule.',
    ],
    workflows: [
      {
        title: '1. Write and check your story',
        detail: 'Pick a style such as daily katha, funny story or explainer, write or paste your scenes, and read every line, voice and mood before you make the video.',
      },
      {
        title: '2. Make a Short or a full video',
        detail: 'Choose an upright video for Shorts and Reels or a wide video for YouTube. Narration, sound effects and subtitles are added for you.',
      },
      {
        title: '3. Check and schedule',
        detail: 'Look over the sound, subtitles, thumbnail and title, then pick when it should go live on your channel.',
      },
    ],
    privacyAndTrust: 'Nothing is ever posted to your channel unless you confirm it yourself. Any outside links in your video details are checked by a person before upload.',
    relatedToolSlug: 'short-hook-pacing-planner',
    faqs: [
      {
        question: 'Will AnimStudio AI post videos without asking me?',
        answer: 'No. You review the story, the preview, the thumbnail, the title and the posting time inside the studio before anything is sent to YouTube.',
      },
      {
        question: 'Can I use it without paying for an AI service?',
        answer: 'Yes. You can start from built-in templates, or plan your Short with the free Short Hook Pacing Planner on this site and paste it in, then add voices, subtitles and music.',
      },
      {
        question: 'What video shapes can I make?',
        answer: 'Upright videos for Shorts and Reels, wide videos for regular YouTube, and square videos.',
      },
    ],
  },
  {
    slug: 'panchang',
    key: 'panchang',
    name: 'Hindu Panchang & Sanskriti Hub',
    badge: 'Daily Panchang for your city',
    category: 'Culture & Knowledge',
    audience: 'Families',
    url: 'https://panchang.keshavsingh.in',
    ctaLabel: 'Open Hindu Panchang',
    shortTagline: "Today's tithi, nakshatra, muhurat and Rahu Kaal for your own city, in Hindi or English.",
    summary:
      'I made this Panchang for families like mine who check the day before a puja, a fast or a new beginning. Choose your city and a date, and it shows the tithi, nakshatra, yoga, karana and vaar, along with sunrise, sunset, Rahu Kaal, Abhijit Muhurat and the Choghadiya for day and night. Timings follow the real sunrise in your city. You will also find vrat dates, festival notes and "Aaj Ka Itihaas", all in Hindi or English.',
    whoItIsFor: 'Families checking shubh muhurat and fasting dates, people learning about Jyotish and the Hindu calendar, and viewers of my @OmkarShivBhakti videos.',
    highlights: [
      "See today's tithi, Rahu Kaal and sunrise for your city",
      'Find good times for a puja with the Choghadiya',
      'Read festival notes and "Aaj Ka Itihaas" in Hindi or English',
    ],
    capabilities: [
      'The full Panchang for the day: tithi, nakshatra with its pada, yoga, karana and vaar, plus Vikram Samvat and Shaka Samvat.',
      'Sunrise, sunset, moonrise, Brahma Muhurat, Abhijit Muhurat, Rahu Kaal, Yamaganda and Gulika Kaal for your city.',
      'Day and night Choghadiya, with Amrit, Shubh, Labh and Char times marked clearly.',
      '"Aaj Ka Itihaas", Sanskrit mantras with their meaning, and short Pauranik katha reflections.',
    ],
    workflows: [
      {
        title: '1. Pick your city and date',
        detail: 'Choose where you are and the day you care about, and every timing updates to match the sunrise there.',
      },
      {
        title: '2. Find a good time',
        detail: 'Look for Abhijit Muhurat and Shubh or Amrit Choghadiya, and avoid Rahu Kaal and Bhadra when planning a ceremony.',
      },
      {
        title: '3. Read the story behind the day',
        detail: 'Read why a festival matters and what happened on this day in history, in English or Hindi.',
      },
    ],
    privacyAndTrust: 'Anyone can use the Panchang freely without signing in. Only approved editors can change what is published.',
    relatedToolSlug: 'panchang-samvat-converter',
    faqs: [
      {
        question: 'India has one time zone, so why do timings change when I change the city?',
        answer: 'The sun rises over an hour earlier in the east of India than in Gujarat. Rahu Kaal, Choghadiya and the day\'s tithi all depend on your local sunrise and sunset, so each city gets its own timings.',
      },
      {
        question: 'Can I read it in Hindi?',
        answer: 'Yes. Every name, festival note and button can be switched between English and Hindi.',
      },
    ],
  },
  {
    slug: 'valmiki-ramayan',
    key: 'valmiki-ramayan',
    name: 'Valmiki Ramayan — Interactive Story Game',
    badge: 'Play all 7 Kands in your browser',
    category: 'Culture & Knowledge',
    audience: 'Families',
    url: '/apps/valmiki-ramayan',
    ctaLabel: 'Play Valmiki Ramayan',
    embedPlayUrl: '/games/valmiki-ramayan/play.html',
    shortTagline: 'Journey from Siddhashrama and Mithila to Ram Setu and Ayodhya Ram Rajya across all seven Kands of Valmiki Ramayan.',
    summary:
      'I created this interactive Valmiki Ramayan story game so families, children and devotees can experience the timeless epic hands-on, right inside a web browser with no download or sign-in required. Every chapter follows Maharshi Valmiki\'s original narrative — from lifting Lord Shiva\'s Pinaka bow in Mithila and protecting Sage Vishwamitra\'s yagna, to walking past the Lakshman Rekha in Panchavati, uniting the Vanara Sena in Kishkindha, crossing the ocean to Ashoka Vatika, inscribing Shri Ram\'s name on the floating stones of Ram Setu, defeating ten-headed Ravana in Lanka, and flying home to Ayodhya on the Pushpaka Vimana under Deepavali skies.',
    whoItIsFor: 'Families, children learning Indian epics, devotees who love Pauranik katha, and anyone who enjoys hand-painted story games.',
    highlights: [
      'Explore 10 hand-painted worlds across all 7 Kands with voice narration',
      'Play as 9 beloved heroes including Shri Ram, Hanuman Ji, Lakshman and Jatayu',
      'Free to play right here in English or Hindi, with no ads inside the game',
    ],
    capabilities: [
      'Play as nine heroes at any moment — Shri Ram, Hanuman Ji, Lakshman, Sugriva, Jambavan, Angada, Vibhishana, Bharat and Jatayu — while your other companions and the marching Vanara Sena fight, guard and cheer beside you.',
      'Experience living 2.5D worlds with interactive camera zoom, 8 seasonal moods (monsoon rain, spring petals, Sharad Purnima full moon & shooting stars), 7 classical Indian raags, and 40 English & Hindi narrated voice clips.',
      'Visit sacred shrines along every road — Vedic Yagna Kunds, Tulsi Vrindavan, Bharat\'s Charan Paduka, Rameshwaram\'s Shiva Lingam, 11-flame Deepstambha lamp pillars and Maharishi Valmiki\'s Kavya-Peetha — plus 9 Sacred Relics, 16 Trophies and Sage Narada\'s 25-question Ramayan quiz.',
      'Enjoy multiple ways to play: Full Story Mode, Play Full Movie across all 10 chapters, 7-Boss Challenge, Lanka Endless Waves, and Pushpaka Vimana flight with the seated royal family and scenic auto-tour.',
    ],
    workflows: [
      {
        title: '1. Begin your journey or watch the full movie',
        detail: 'Click Play in Browser above, then choose New Story to walk through all seven Kands yourself or Play Full Movie to sit back with narration and subtitles.',
      },
      {
        title: '2. Switch heroes, command the Vanara Sena and honour Dharma',
        detail: 'Press keys 1 to 9 to swap live with companions on screen, press R or Z to rally the Vanara Sena, offer Pranam with X, visit sacred shrines with E, and collect 9 Relics and 16 Trophies.',
      },
      {
        title: '3. Learn together as a family',
        detail: 'Switch between English and Hindi with the L key, browse all 10 Sanskrit shlokas with I, cycle 7 classical raags with F2, or play Sage Narada\'s 25-question quiz with Y.',
      },
    ],
    privacyAndTrust: 'The game runs entirely in your browser and stores your high score, unlocked boons and progress only on your own device. No account or personal details are asked for.',
    relatedToolSlug: 'panchang-samvat-converter',
    faqs: [
      {
        question: 'Is Valmiki Ramayan free to play and safe for children?',
        answer: 'Yes. It is completely free, contains no in-game purchases or external chat, and stays faithful to Maharshi Valmiki\'s Ramayan with respectful stories, shlokas and family-friendly difficulty options.',
      },
      {
        question: 'Can I play with a keyboard, mouse or game controller?',
        answer: 'Yes. Walk in 2.5D with W/A/S/D or Arrow keys, jump with Space, offer Pranam with X, attack with J or Left-Click, cycle 5 divine Astras with Tab, fire Astras with Q or Right-Click, zoom with Mouse Scroll or +/-, switch heroes with 1–9, fly the Pushpaka Vimana with F, or plug in an Xbox or PlayStation controller.',
      },
      {
        question: 'Why does the first launch take a few seconds to load?',
        answer: 'All 31 hand-painted backgrounds and character artworks, 7 classical raags, and 40 English & Hindi narrated voice clips load once into your browser so you can move seamlessly between all 10 worlds without waiting later.',
      },
    ],
  },
  {
    slug: 'pratiyogita',
    key: 'pratiyogita',
    name: 'Pratiyogita',
    badge: 'School contests, sports and live quizzes',
    category: 'Community & Family',
    audience: 'Students & Schools',
    url: 'https://pratiyogita.keshavsingh.in',
    ctaLabel: 'Open Pratiyogita',
    shortTagline: 'School olympiads, local sports, toppers lists and live YouTube quizzes in one fair place.',
    summary:
      'I built Pratiyogita so that small school olympiads, local sports tournaments and live YouTube quizzes can be run fairly and celebrated properly. Each school is given one official code by state and district, so toppers lists stay clean and nobody gets counted twice. Viewers of a live quiz can claim their score safely, and people who want to sponsor prizes for students can do it openly through UPI.',
    whoItIsFor: 'Schools, students, local sports organisers, people who sponsor prizes, and viewers who take part in live YouTube quizzes.',
    highlights: [
      'Find school contests and sports events near you',
      "See toppers by school, district and state",
      'Claim your live quiz score safely',
    ],
    capabilities: [
      'Registrations for school exams, olympiads and local sports, organised by school, city and district.',
      'Match schedules, round results and toppers lists you can filter by place and school.',
      'A safe way for live quiz viewers to prove their YouTube channel name when claiming a prize.',
      'Open UPI sponsorship, where each payment reference is checked before thanks are shown.',
    ],
    workflows: [
      {
        title: '1. Browse contests and toppers',
        detail: 'Filter studies and sports events by state, district, school and season to see schedules and official merit lists.',
      },
      {
        title: '2. Claim your live quiz score',
        detail: 'During a live quiz, confirm your public YouTube channel name and record your score for that round.',
      },
      {
        title: '3. Sponsor a student prize',
        detail: 'Pay through your usual UPI app and share the payment reference so your support can be checked and acknowledged.',
      },
    ],
    privacyAndTrust: 'Pratiyogita never asks for bank passwords or card numbers, and it does not keep your YouTube sign-in after checking your channel name.',
    faqs: [
      {
        question: 'How does the live quiz check protect viewers?',
        answer: 'It only looks at your public channel name so nobody can pretend to be you when claiming a prize. Your sign-in is not kept afterwards.',
      },
      {
        question: 'Are schools checked before they appear on toppers lists?',
        answer: 'Yes. A newly added school waits for review until an administrator gives it its official state, district and school code.',
      },
    ],
  },
  {
    slug: 'social-analytics',
    key: 'social',
    name: 'SocialPulse Analytics',
    badge: 'Understand how your videos are doing',
    category: 'Creator & Media',
    audience: 'Creators',
    url: 'https://social.keshavsingh.in',
    ctaLabel: 'Open SocialPulse Analytics',
    shortTagline: 'Find out which of your videos really took off, and what your channel could earn.',
    summary:
      'I made SocialPulse for creators who want to know why some videos take off and others do not, without guessing. It compares each video\'s views with the size of your channel, so the ones that truly did well stand out. It also helps you estimate earnings from regular videos, Shorts and sponsorships, and look at how well your opening seconds and posting times are working. Over time, your own upload history becomes a plan you can repeat.',
    whoItIsFor: 'YouTube and Shorts creators who want to understand which ideas work, where viewers leave, and what their channel can realistically earn.',
    highlights: [
      'Spot the videos that did far better than usual',
      'Estimate earnings from videos, Shorts and sponsors',
      'Check your opening seconds and best posting times',
    ],
    capabilities: [
      'Compare each video\'s views with your channel size to find the real winners.',
      'An earnings estimator that mixes regular videos, Shorts and sponsorships.',
      'Checks for your titles, your first three seconds, and good posting times for Indian and worldwide viewers.',
      'See how many people come from your video descriptions to the free tools on this site.',
    ],
    workflows: [
      {
        title: '1. Find your best video ideas',
        detail: 'Rank your recent uploads by how far they beat your usual views, and see which kinds of stories or topics keep working.',
      },
      {
        title: '2. Plan your earnings and goals',
        detail: 'Try different audience countries to see how earnings change, and follow your progress towards the YouTube Partner Programme.',
      },
    ],
    privacyAndTrust: 'The public calculators work without an account. Your own channel workspace is private and needs you to sign in.',
    relatedToolSlug: 'youtube-earnings-estimator',
    faqs: [
      {
        question: 'Do I have to connect my YouTube channel first?',
        answer: 'No. Visitor mode lets anyone try the growth and earnings estimates straight away without making an account.',
      },
      {
        question: 'How does it decide which videos did really well?',
        answer: 'It compares each video\'s views after 7 and 30 days with your channel\'s usual views, not just your subscriber count. That way even a small channel\'s breakout videos stand out.',
      },
      {
        question: 'Why are Shorts earnings shown separately from regular videos?',
        answer: 'Regular videos and Shorts are paid in different ways by YouTube, so a view on a regular video usually earns much more than a view on a Short.',
      },
    ],
  },
  {
    slug: 'ghar-ledger',
    key: 'ghar-ledger',
    name: 'Ghar Ledger',
    badge: 'Your household hisaab book',
    category: 'Community & Family',
    audience: 'Families',
    url: 'https://ghar.keshavsingh.in',
    ctaLabel: 'Open Ghar Ledger',
    shortTagline: 'Keep the monthly hisaab for milk, newspaper, house help, tuition and groceries without a paper diary.',
    summary:
      'Every Indian home settles the same small bills at the end of the month: the milkman, the newspaper, the house help, tuition, water cans and the local kirana. I built Ghar Ledger to replace the kitchen diary and the scattered WhatsApp messages. Mark each day on a simple calendar, note skipped days or extra deliveries, and see what you owe at month-end. If a rate changes, your earlier months stay exactly as they were. There are no ads.',
    whoItIsFor: 'Families and shared homes who want one clear monthly hisaab instead of a paper diary and WhatsApp notes.',
    highlights: [
      'Mark milk, newspaper and house help on a daily calendar',
      'See exactly what you owe each vendor this month',
      'Share the same hisaab with your family',
    ],
    capabilities: [
      'A separate page for each vendor: milk, newspaper, house help, tuition, water cans, tiffin and the grocery shop.',
      'Tap a day on the calendar to note the quantity, a holiday, an extra delivery or an advance.',
      'Your family sees the same month and the same total, so nobody argues at month-end.',
    ],
    workflows: [
      {
        title: '1. Add your vendors once',
        detail: 'Set the price per litre, per day or per month, and invite your family members to your home\'s book.',
      },
      {
        title: '2. Note changes in a few seconds',
        detail: 'Tap any date to mark a skipped or extra delivery, then settle the correct total at month-end.',
      },
    ],
    privacyAndTrust: 'Only the family members you approve can see your household book, and it is never used to show you ads.',
    faqs: [
      {
        question: 'Does Ghar Ledger connect to my bank or read my SMS?',
        answer: 'No. It is a simple household book that you fill in yourself. It never reads your bank, your SMS or any passwords.',
      },
      {
        question: 'What if the milkman changes his rate in the middle of the month?',
        answer: 'You enter the date the new rate starts. Days before it keep the old price and days after it use the new one.',
      },
      {
        question: 'Can two people in the family update it from different phones?',
        answer: 'Yes. Approved family members can all see and update the same month.',
      },
    ],
  },
  {
    slug: 'famsphere',
    key: 'famsphere',
    name: 'FamSphere Mobile App',
    badge: 'A private family app for your phone',
    category: 'Community & Family',
    audience: 'Families',
    url: '/apps/famsphere',
    ctaLabel: 'Read about FamSphere',
    shortTagline: 'A private, ad-free family app for Android and iPhone: steps, document scanning and family check-ins.',
    summary:
      'FamSphere is the phone app I am building for my family\'s private circle, for Android and iPhone. You join your family by scanning a QR code, unlock the app with your fingerprint or face, count your daily steps, and turn photos of receipts or homework into a PDF right on your phone. Family members can check in with each other in an emergency. The app has no ads, and it explains why it needs each permission before asking.',
    whoItIsFor: 'Families who use my apps together and want a simple, private companion on Android or iPhone.',
    highlights: [
      'Join your family circle by scanning a QR code',
      'Turn photos of receipts or homework into a PDF',
      'Count your steps and check in with family',
    ],
    capabilities: [
      'Join your family by scanning a QR code, and unlock the app with your fingerprint or face.',
      'A step counter with distance and calories, which you can choose to share with your family circle.',
      'A camera scanner that turns photos of receipts or homework into a multi-page PDF, even without internet.',
      'Emergency check-ins with your family circle.',
    ],
    workflows: [
      {
        title: '1. Clear about permissions',
        detail: 'Before the app asks for your camera, steps or location, it tells you in plain words why it needs it.',
      },
      {
        title: '2. Scan and share only when you want',
        detail: 'Make PDFs on your phone without internet, or add a family member by scanning a QR code.',
      },
    ],
    privacyAndTrust: 'Exactly what the app collects about fitness, files, contacts and location is written out on the privacy policy page of this site.',
    faqs: [
      {
        question: 'Where is the FamSphere privacy policy?',
        answer: 'It is on the privacy policy page of keshavsingh.in, and the data deletion page explains how to remove your data.',
      },
      {
        question: 'Are my scanned documents uploaded anywhere?',
        answer: 'No. Scanning and making the PDF happen on your own phone, so your receipts and school forms stay with you unless you choose to share them.',
      },
      {
        question: 'Does FamSphere show ads or track me across other apps?',
        answer: 'No. There are no ads and no tracking across other apps.',
      },
    ],
  },
  {
    slug: 'portfolio',
    key: 'portfolio',
    name: 'My Portfolio & CV',
    badge: 'My work and career',
    category: 'Engineering & Career',
    audience: 'About Me',
    url: 'https://portfolio.keshavsingh.in',
    ctaLabel: 'Visit my portfolio',
    shortTagline: 'My work history, projects I have shared on GitHub, and a CV you can download.',
    summary:
      'This is where I keep my professional side, on its own site so this one can stay about my family apps and tools. You can read about the companies I have worked with, including Publicis Sapient, R Systems, Marlabs and Unthinkable Solutions, look through projects I have shared on GitHub, and download an up-to-date copy of my CV as a PDF. If you would like to work with me, there is a way to get in touch there too.',
    whoItIsFor: 'Recruiters, hiring managers and anyone who wants to know about my work and career.',
    highlights: [
      'Read about the companies I have worked with',
      'Browse projects I have shared on GitHub',
      'Download my latest CV as a PDF',
    ],
    capabilities: [
      'A timeline of my roles and the work I did in each.',
      'A CV you can download as a PDF or print straight from the page.',
      'A list of my shared projects on GitHub and a way to contact me.',
    ],
    workflows: [
      {
        title: '1. Look through my experience',
        detail: 'Read about my time at Publicis Sapient, R Systems, Marlabs and Unthinkable Solutions.',
      },
      {
        title: '2. Get my CV',
        detail: 'Download an always up-to-date PDF of my CV, or send me a message.',
      },
    ],
    privacyAndTrust: 'My portfolio lives on its own ad-free site, portfolio.keshavsingh.in.',
    faqs: [
      {
        question: 'Why is your portfolio on a separate site?',
        answer: 'So recruiters get a quick, ad-free page about my career, while keshavsingh.in stays focused on the free tools and apps I made for families, students and creators.',
      },
      {
        question: 'Is the CV always up to date?',
        answer: 'Yes. The PDF is made fresh from my latest details each time you download it, instead of being an old saved file.',
      },
    ],
  },
];
