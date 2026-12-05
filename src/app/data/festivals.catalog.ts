/**
 * Evergreen Hindu festival reference for the /festivals page.
 *
 * Deliberately contains NO year-specific Gregorian dates: each entry gives the traditional tithi rule
 * and the usual Gregorian window. Exact dates come from the Panchang app for the reader's city.
 *
 * Month convention: lunar months are grouped the North Indian (Purnimanta) way, where the dark
 * fortnight (Krishna paksha) carries the name of the month that follows. Where the Amanta reckoning
 * (Maharashtra, Gujarat, Karnataka, Andhra Pradesh, Telangana and others) gives a different month
 * name, the entry says so in `regionalNote`.
 */

export type FestivalCategory = 'Major festival' | 'Vrat' | 'Jayanti' | 'Harvest & season';

export const FESTIVAL_CATEGORIES: readonly FestivalCategory[] = [
  'Major festival',
  'Vrat',
  'Jayanti',
  'Harvest & season',
];

export interface HinduMonth {
  nameEnglish: string;
  nameHindi: string;
  /** Usual Gregorian span; Purnimanta months begin about two weeks earlier than Amanta ones. */
  gregorianSpan: string;
  ritu: string;
  rituHindi: string;
  note: string;
}

export interface Festival {
  slug: string;
  nameEnglish: string;
  nameHindi: string;
  /** Index into HINDU_MONTHS (0 = Chaitra … 11 = Phalguna). */
  monthIndex: number;
  tithiRule: string;
  usualWindow: string;
  whatItCelebrates: string;
  howFamiliesObserve: string;
  fastOrFeast: string;
  category: FestivalCategory;
  /** Short note where regional practice or month naming differs. */
  regionalNote?: string;
}

export interface Ekadashi {
  nameEnglish: string;
  nameHindi: string;
  /** Index into HINDU_MONTHS, Purnimanta naming. */
  monthIndex: number;
  paksha: 'Krishna' | 'Shukla';
}

export const HINDU_MONTHS: readonly HinduMonth[] = [
  {
    nameEnglish: 'Chaitra',
    nameHindi: 'चैत्र',
    gregorianSpan: 'March–April',
    ritu: 'Vasant (spring)',
    rituHindi: 'वसंत',
    note: 'The lunar new year begins on its bright first day in much of North and West India, along with spring Navratri.',
  },
  {
    nameEnglish: 'Vaishakha',
    nameHindi: 'वैशाख',
    gregorianSpan: 'April–May',
    ritu: 'Vasant (spring)',
    rituHindi: 'वसंत',
    note: 'Wheat harvest season in the North; considered especially good for charity, new beginnings and buying gold.',
  },
  {
    nameEnglish: 'Jyeshtha',
    nameHindi: 'ज्येष्ठ',
    gregorianSpan: 'May–June',
    ritu: 'Grishma (summer)',
    rituHindi: 'ग्रीष्म',
    note: 'The hottest stretch of the year, when offering water to the thirsty is seen as a great act of merit.',
  },
  {
    nameEnglish: 'Ashadha',
    nameHindi: 'आषाढ़',
    gregorianSpan: 'June–July',
    ritu: 'Grishma (summer)',
    rituHindi: 'ग्रीष्म',
    note: 'The monsoon usually arrives; Devshayani Ekadashi opens the four-month Chaturmas period.',
  },
  {
    nameEnglish: 'Shravana',
    nameHindi: 'श्रावण',
    gregorianSpan: 'July–August',
    ritu: 'Varsha (monsoon)',
    rituHindi: 'वर्षा',
    note: 'The monsoon month dear to Shiva, with Monday fasts (Sawan Somvar) and the Kanwar pilgrimage.',
  },
  {
    nameEnglish: 'Bhadrapada',
    nameHindi: 'भाद्रपद',
    gregorianSpan: 'August–September',
    ritu: 'Varsha (monsoon)',
    rituHindi: 'वर्षा',
    note: 'The late-monsoon month of Janmashtami and Ganesh Chaturthi.',
  },
  {
    nameEnglish: 'Ashvin',
    nameHindi: 'आश्विन',
    gregorianSpan: 'September–October',
    ritu: 'Sharad (autumn)',
    rituHindi: 'शरद',
    note: 'Begins with remembrance of ancestors and turns into the festive run of Navratri and Dussehra.',
  },
  {
    nameEnglish: 'Kartika',
    nameHindi: 'कार्तिक',
    gregorianSpan: 'October–November',
    ritu: 'Sharad (autumn)',
    rituHindi: 'शरद',
    note: 'The month of lamps: Diwali, early-morning holy dips and lighting diyas by water and tulsi.',
  },
  {
    nameEnglish: 'Margashirsha',
    nameHindi: 'मार्गशीर्ष',
    gregorianSpan: 'November–December',
    ritu: 'Hemanta (early winter)',
    rituHindi: 'हेमंत',
    note: 'In the Bhagavad Gita, Krishna names this as the best of months; also called Agahan.',
  },
  {
    nameEnglish: 'Pausha',
    nameHindi: 'पौष',
    gregorianSpan: 'December–January',
    ritu: 'Hemanta (early winter)',
    rituHindi: 'हेमंत',
    note: 'A cold, quiet month; many families avoid weddings while the Sun is in Dhanu (Kharmas).',
  },
  {
    nameEnglish: 'Magha',
    nameHindi: 'माघ',
    gregorianSpan: 'January–February',
    ritu: 'Shishira (late winter)',
    rituHindi: 'शिशिर',
    note: 'The month of the Magh Mela at Prayagraj and of holy dips in rivers at dawn.',
  },
  {
    nameEnglish: 'Phalguna',
    nameHindi: 'फाल्गुन',
    gregorianSpan: 'February–March',
    ritu: 'Shishira (late winter)',
    rituHindi: 'शिशिर',
    note: 'The last month of the lunar year, ending with Maha Shivaratri and Holi.',
  },
];

export const FESTIVALS: readonly Festival[] = [
  {
    slug: 'chaitra-navratri',
    nameEnglish: 'Chaitra Navratri',
    nameHindi: 'चैत्र नवरात्रि',
    monthIndex: 0,
    tithiRule: 'Chaitra Shukla Pratipada to Navami',
    usualWindow: 'March or April',
    whatItCelebrates:
      'Nine nights devoted to Goddess Durga in her nine forms, held at the start of the lunar new year. It is the spring counterpart of the better-known autumn Navratri and ends on Ram Navami.',
    howFamiliesObserve:
      'Many homes sow barley in a clay pot (ghatasthapana) on the first day and light a lamp that is kept burning. Devotees fast fully or eat only fruit and vrat foods, and on Ashtami or Navami young girls are fed and honoured as forms of the Goddess (kanya pujan).',
    fastOrFeast: 'Nine-day fast for many; kanya pujan feast at the end',
    category: 'Major festival',
  },
  {
    slug: 'gudi-padwa-ugadi',
    nameEnglish: 'Gudi Padwa & Ugadi',
    nameHindi: 'गुड़ी पाड़वा / उगादि',
    monthIndex: 0,
    tithiRule: 'Chaitra Shukla Pratipada',
    usualWindow: 'March or April',
    whatItCelebrates:
      'New Year’s Day in the lunar calendar, marking the start of a fresh year of the Hindu calendar. Maharashtra calls it Gudi Padwa, while Karnataka, Andhra Pradesh and Telangana call it Ugadi.',
    howFamiliesObserve:
      'In Maharashtra a gudi, a pole topped with an upturned pot and bright cloth, is raised outside the home. In the Deccan, families prepare Ugadi pachadi, a mix of six tastes such as neem, jaggery and tamarind, as a reminder that the year will bring every flavour of life. Many people listen to the reading of the new year’s almanac (panchanga shravanam).',
    fastOrFeast: 'Feast: festive sweets such as puran poli and holige',
    category: 'Harvest & season',
    regionalNote:
      'Sindhi families celebrate Cheti Chand around the same time; Tamil Nadu, Kerala, Punjab, Bengal and Assam follow a solar new year in mid-April instead.',
  },
  {
    slug: 'ram-navami',
    nameEnglish: 'Ram Navami',
    nameHindi: 'राम नवमी',
    monthIndex: 0,
    tithiRule: 'Chaitra Shukla Navami',
    usualWindow: 'March or April',
    whatItCelebrates:
      'The birth of Lord Rama, the seventh avatar of Vishnu, in Ayodhya. Tradition holds that he was born at midday, so the main worship is timed around noon.',
    howFamiliesObserve:
      'Families read or listen to the Ramcharitmanas or Ramayana, sing bhajans and rock a small cradle with an image of baby Rama. Ayodhya draws very large crowds, and many temples hold processions.',
    fastOrFeast: 'Fast until the midday puja for many; panjiri and kheer as prasad',
    category: 'Jayanti',
  },
  {
    slug: 'hanuman-jayanti',
    nameEnglish: 'Hanuman Jayanti',
    nameHindi: 'हनुमान जयंती',
    monthIndex: 0,
    tithiRule: 'Chaitra Purnima (in most of North India)',
    usualWindow: 'March or April',
    whatItCelebrates:
      'The birth of Hanuman, the devoted servant of Rama, admired for strength, courage, humility and self-control. He is widely worshipped as a protector who removes fear and obstacles.',
    howFamiliesObserve:
      'Devotees visit Hanuman temples early in the morning, offer sindoor and oil, and recite the Hanuman Chalisa, often many times over. Sundarkand readings in homes and temples are common.',
    fastOrFeast: 'Many fast; boondi and besan laddoo are traditional offerings',
    category: 'Jayanti',
    regionalNote:
      'The date varies in the South: Tamil Nadu, Andhra Pradesh, Telangana and Karnataka each keep their own day, at other times of the year.',
  },
  {
    slug: 'akshaya-tritiya',
    nameEnglish: 'Akshaya Tritiya',
    nameHindi: 'अक्षय तृतीया',
    monthIndex: 1,
    tithiRule: 'Vaishakha Shukla Tritiya',
    usualWindow: 'April or May',
    whatItCelebrates:
      '“Akshaya” means never diminishing, and good deeds done on this day are believed to bear lasting fruit. It is also observed as the birth anniversary of Parashurama.',
    howFamiliesObserve:
      'Many consider the whole day auspicious without needing a separate muhurat, so it is popular for weddings, griha pravesh, starting a business and buying gold. Giving water pots, food, clothes and grain to those in need is a long-standing custom.',
    fastOrFeast: 'Not a fasting day for most; charity is the focus',
    category: 'Major festival',
  },
  {
    slug: 'buddha-purnima',
    nameEnglish: 'Buddha Purnima',
    nameHindi: 'बुद्ध पूर्णिमा',
    monthIndex: 1,
    tithiRule: 'Vaishakha Purnima',
    usualWindow: 'April or May (usually May)',
    whatItCelebrates:
      'The full moon associated with the birth, enlightenment and passing of Gautama Buddha. Many Hindu traditions also count the Buddha among the avatars of Vishnu, so the day is honoured across communities.',
    howFamiliesObserve:
      'Families visit temples and viharas, bathe in rivers on the full moon, and give food and alms. Bodh Gaya and Sarnath see large gatherings.',
    fastOrFeast: 'Simple vegetarian food; kheer is common',
    category: 'Jayanti',
  },
  {
    slug: 'vat-savitri',
    nameEnglish: 'Vat Savitri Vrat',
    nameHindi: 'वट सावित्री व्रत',
    monthIndex: 2,
    tithiRule: 'Jyeshtha Amavasya (North India)',
    usualWindow: 'May or June',
    whatItCelebrates:
      'The story of Savitri, whose devotion and quick wit persuaded Yama, the god of death, to return the life of her husband Satyavan. The banyan tree (vat), long-lived and shady, is at the heart of the worship.',
    howFamiliesObserve:
      'Married women fast, dress in festive clothes, and walk around a banyan tree while winding a raw cotton thread around its trunk. They then hear or read the Savitri–Satyavan katha together and pray for their husband’s long life.',
    fastOrFeast: 'Fast for married women, broken after the puja',
    category: 'Vrat',
    regionalNote:
      'Maharashtra, Gujarat and parts of the South keep it on Jyeshtha Purnima instead, as Vat Purnima.',
  },
  {
    slug: 'ganga-dussehra',
    nameEnglish: 'Ganga Dussehra',
    nameHindi: 'गंगा दशहरा',
    monthIndex: 2,
    tithiRule: 'Jyeshtha Shukla Dashami',
    usualWindow: 'May or June',
    whatItCelebrates:
      'The descent of the river Ganga from heaven to earth, brought down by the prayers of King Bhagiratha. The name refers to ten (dasha) kinds of wrongdoing that a dip in the Ganga is said to wash away.',
    howFamiliesObserve:
      'Pilgrims bathe at Haridwar, Rishikesh, Prayagraj and Varanasi, and evening aarti on the ghats is especially grand. Those far from the river bathe at home with a little Gangajal and give water, fruit or fans in charity.',
    fastOrFeast: 'Holy dip and charity; no fixed fast',
    category: 'Major festival',
  },
  {
    slug: 'rath-yatra',
    nameEnglish: 'Rath Yatra',
    nameHindi: 'रथ यात्रा',
    monthIndex: 3,
    tithiRule: 'Ashadha Shukla Dwitiya',
    usualWindow: 'June or July',
    whatItCelebrates:
      'The yearly journey of Lord Jagannath, his brother Balabhadra and sister Subhadra from the temple in Puri to the Gundicha temple. The deities ride in huge wooden chariots built fresh every year.',
    howFamiliesObserve:
      'In Puri, hundreds of thousands of devotees pull the chariots with thick ropes, which is believed to be deeply meritorious. Many towns across India and abroad now hold their own chariot processions with kirtan and prasad.',
    fastOrFeast: 'Feast: Jagannath mahaprasad where available',
    category: 'Major festival',
  },
  {
    slug: 'guru-purnima',
    nameEnglish: 'Guru Purnima',
    nameHindi: 'गुरु पूर्णिमा',
    monthIndex: 3,
    tithiRule: 'Ashadha Purnima',
    usualWindow: 'June or July (usually July)',
    whatItCelebrates:
      'A day to honour teachers and spiritual guides. It is also called Vyasa Purnima, after Sage Ved Vyasa, traditionally credited with arranging the Vedas and composing the Mahabharata.',
    howFamiliesObserve:
      'Disciples visit their guru or ashram to offer flowers, fruit and gratitude. Families often thank parents and school teachers too, and many begin a new study or practice on this day.',
    fastOrFeast: 'Optional fast; offerings to the guru',
    category: 'Jayanti',
  },
  {
    slug: 'nag-panchami',
    nameEnglish: 'Nag Panchami',
    nameHindi: 'नाग पंचमी',
    monthIndex: 4,
    tithiRule: 'Shravana Shukla Panchami (most regions)',
    usualWindow: 'July or August',
    whatItCelebrates:
      'Reverence for snakes (nagas), which appear throughout Hindu tradition, from Shesha who supports Vishnu to Vasuki around Shiva’s neck. The monsoon, when snakes come out of flooded burrows, is the natural season for it.',
    howFamiliesObserve:
      'Families draw snake figures on the walls or worship stone or metal naga images with milk, flowers and turmeric. Many avoid digging the soil on this day. Offering milk to live snakes is best avoided: snakes cannot digest it and handling them causes harm.',
    fastOrFeast: 'Many eat simple, uncooked or lightly cooked food',
    category: 'Vrat',
    regionalNote: 'A few regions keep it on a different Panchami of the monsoon months.',
  },
  {
    slug: 'raksha-bandhan',
    nameEnglish: 'Raksha Bandhan',
    nameHindi: 'रक्षा बंधन',
    monthIndex: 4,
    tithiRule: 'Shravana Purnima',
    usualWindow: 'Usually August',
    whatItCelebrates:
      'The bond between brothers and sisters. A sister ties a rakhi, a thread of protection, on her brother’s wrist, and he promises to stand by her.',
    howFamiliesObserve:
      'Sisters prepare a thali with roli, rice, a diya and sweets, apply a tilak, tie the rakhi and feed their brother something sweet, and brothers give a gift in return. Cousins and close friends are often included. Many families check the Panchang to avoid tying rakhi during Bhadra kaal.',
    fastOrFeast: 'Feast: sweets and a family meal',
    category: 'Major festival',
  },
  {
    slug: 'janmashtami',
    nameEnglish: 'Krishna Janmashtami',
    nameHindi: 'कृष्ण जन्माष्टमी',
    monthIndex: 5,
    tithiRule: 'Bhadrapada Krishna Ashtami (Purnimanta)',
    usualWindow: 'August or September',
    whatItCelebrates:
      'The birth of Lord Krishna in a prison cell in Mathura at midnight, on a dark and stormy night. It is one of the most joyful festivals of the year.',
    howFamiliesObserve:
      'Devotees fast through the day and break it after the midnight birth, when baby Krishna is bathed, dressed and placed in a decorated cradle. Homes and temples set up jhankis showing scenes from his life, and in Maharashtra the next day brings Dahi Handi, where human pyramids reach for a pot of curd.',
    fastOrFeast: 'Day-long fast; midnight feast of makhan-mishri and panjiri',
    category: 'Jayanti',
    regionalNote:
      'Amanta calendars name the same day Shravana Krishna Ashtami (Gokulashtami). Smarta and Vaishnava traditions sometimes keep it on consecutive days.',
  },
  {
    slug: 'ganesh-chaturthi',
    nameEnglish: 'Ganesh Chaturthi',
    nameHindi: 'गणेश चतुर्थी',
    monthIndex: 5,
    tithiRule: 'Bhadrapada Shukla Chaturthi',
    usualWindow: 'August or September',
    whatItCelebrates:
      'The birth of Lord Ganesha, the remover of obstacles and the god of new beginnings and wisdom. The festival lasts up to ten days and ends on Anant Chaturdashi.',
    howFamiliesObserve:
      'A clay idol is welcomed home and worshipped with durva grass, red flowers and modaks. Families keep it for one and a half, three, five, seven or ten days, then immerse it with song. Clay idols and immersion in a bucket or tank at home are kinder to rivers. By tradition, people avoid looking at the moon on the night of Chaturthi.',
    fastOrFeast: 'Feast: modak, laddoo and festive meals',
    category: 'Major festival',
  },
  {
    slug: 'pitru-paksha',
    nameEnglish: 'Pitru Paksha',
    nameHindi: 'पितृ पक्ष',
    monthIndex: 6,
    tithiRule: 'Ashvin Krishna Paksha, ending on Sarva Pitru Amavasya (Purnimanta)',
    usualWindow: 'September, sometimes into October',
    whatItCelebrates:
      'A fortnight for remembering and feeding one’s ancestors (pitrs). Each family performs shraddha on the tithi on which a parent or grandparent passed away; the final day, Mahalaya or Sarva Pitru Amavasya, covers anyone whose tithi is unknown.',
    howFamiliesObserve:
      'Sons or other family members offer water with sesame and kusha grass (tarpan), and cook simple sattvic food, part of which is set aside for crows, cows and dogs. Many families feed priests or the poor and avoid new purchases, weddings and celebrations during these days.',
    fastOrFeast: 'Simple sattvic meals; offerings for ancestors',
    category: 'Vrat',
    regionalNote: 'Amanta calendars place this fortnight at the end of Bhadrapada; the days are the same.',
  },
  {
    slug: 'sharad-navratri',
    nameEnglish: 'Sharad Navratri',
    nameHindi: 'शारदीय नवरात्रि',
    monthIndex: 6,
    tithiRule: 'Ashvin Shukla Pratipada to Navami',
    usualWindow: 'September or October',
    whatItCelebrates:
      'The main Navratri of the year: nine nights honouring Goddess Durga and her victory over the buffalo demon Mahishasura. Each day is linked to one of her nine forms, from Shailputri to Siddhidatri.',
    howFamiliesObserve:
      'It looks different across India: Garba and Dandiya in Gujarat, Durga Puja pandals in Bengal, Golu doll displays in Tamil Nadu, and fasting with ghatasthapana and kanya pujan in the North. Many fast all nine days or on the first and last.',
    fastOrFeast: 'Fasting with vrat foods; kanya pujan and festive meals',
    category: 'Major festival',
  },
  {
    slug: 'dussehra',
    nameEnglish: 'Dussehra (Vijayadashami)',
    nameHindi: 'दशहरा (विजयादशमी)',
    monthIndex: 6,
    tithiRule: 'Ashvin Shukla Dashami',
    usualWindow: 'September or October',
    whatItCelebrates:
      'The victory of good over evil, remembered as Rama’s defeat of Ravana and as Durga’s triumph over Mahishasura. It is considered a very auspicious day to begin learning or new work.',
    howFamiliesObserve:
      'In the North, Ramlila plays end with the burning of effigies of Ravana, Meghnad and Kumbhakarna. In Bengal, Durga idols are immersed; in Maharashtra people exchange apta leaves as “gold”; and in parts of the South, tools, books and vehicles are worshipped around this time.',
    fastOrFeast: 'Feast: jalebi, sweets and family meals',
    category: 'Major festival',
  },
  {
    slug: 'sharad-purnima',
    nameEnglish: 'Sharad Purnima',
    nameHindi: 'शरद पूर्णिमा',
    monthIndex: 6,
    tithiRule: 'Ashvin Purnima',
    usualWindow: 'Usually October',
    whatItCelebrates:
      'The bright full moon of early autumn, traditionally said to be the one night the moon shines with all sixteen kalas. In Braj it recalls Krishna’s Raas Leela with the gopis.',
    howFamiliesObserve:
      'Families make rice kheer and leave it in the moonlight for a few hours before eating it as prasad. In Bengal and Odisha many worship Lakshmi this night (Kojagari), and in Maharashtra friends gather for Kojagiri with spiced milk.',
    fastOrFeast: 'Feast: moonlit kheer or spiced milk',
    category: 'Harvest & season',
  },
  {
    slug: 'karva-chauth',
    nameEnglish: 'Karva Chauth',
    nameHindi: 'करवा चौथ',
    monthIndex: 7,
    tithiRule: 'Kartika Krishna Chaturthi (Purnimanta)',
    usualWindow: 'October or November',
    whatItCelebrates:
      'A fast kept by married women for the wellbeing and long life of their husbands. It is mainly observed in Punjab, Haryana, Rajasthan, Uttar Pradesh, Delhi and neighbouring states.',
    howFamiliesObserve:
      'Before dawn, women eat sargi, often sent by the mother-in-law, then fast without food or water until moonrise. In the evening they gather for the katha with an earthen pot (karva), and at moonrise they look at the moon through a sieve and break the fast from their husband’s hands.',
    fastOrFeast: 'Strict sunrise-to-moonrise fast',
    category: 'Vrat',
    regionalNote: 'Moonrise time differs by city, so the fast ends at different times in different places.',
  },
  {
    slug: 'dhanteras',
    nameEnglish: 'Dhanteras',
    nameHindi: 'धनतेरस',
    monthIndex: 7,
    tithiRule: 'Kartika Krishna Trayodashi (Purnimanta)',
    usualWindow: 'October or November',
    whatItCelebrates:
      'The first day of the Diwali festival. It honours Dhanvantari, the physician of the gods who appeared from the churning of the ocean, and invites prosperity into the home.',
    howFamiliesObserve:
      'Families clean the house, buy a new utensil, coins or gold, and light the first lamps of Diwali. In the evening, many place a lamp facing south for Yama (Yama deepam), praying that the family is spared untimely death.',
    fastOrFeast: 'No fast; evening puja and sweets',
    category: 'Major festival',
  },
  {
    slug: 'diwali',
    nameEnglish: 'Diwali (Deepavali)',
    nameHindi: 'दीपावली',
    monthIndex: 7,
    tithiRule: 'Kartika Amavasya (Purnimanta)',
    usualWindow: 'October or November',
    whatItCelebrates:
      'The festival of lights, celebrated on the darkest night of the month. In the North it marks Rama’s return to Ayodhya after fourteen years of exile; across India it is the night of Lakshmi, goddess of wealth and wellbeing.',
    howFamiliesObserve:
      'Homes are cleaned, decorated with rangoli and lit with diyas. In the evening, during the Pradosh period, families perform Lakshmi–Ganesh puja, then share sweets, visit relatives and exchange gifts. Many families now choose diyas and quieter celebrations over loud crackers.',
    fastOrFeast: 'Feast: mithai, namkeen and a festive dinner',
    category: 'Major festival',
    regionalNote:
      'Amanta calendars call the same night Ashvin Amavasya. In much of South India, Naraka Chaturdashi, the day before, is the main day of celebration.',
  },
  {
    slug: 'govardhan-puja',
    nameEnglish: 'Govardhan Puja & Annakut',
    nameHindi: 'गोवर्धन पूजा',
    monthIndex: 7,
    tithiRule: 'Kartika Shukla Pratipada',
    usualWindow: 'October or November, the day after Diwali',
    whatItCelebrates:
      'Krishna lifting Govardhan hill on his little finger to shelter the people and cattle of Braj from Indra’s storm. It celebrates humility and gratitude to nature.',
    howFamiliesObserve:
      'Families shape a small Govardhan from cow dung or clay in the courtyard and walk around it in worship. Temples prepare annakut, a “mountain of food” with dozens of dishes offered to Krishna and shared as prasad.',
    fastOrFeast: 'Feast: annakut with many dishes',
    category: 'Major festival',
    regionalNote: 'In Gujarat and some other regions, this day is celebrated as the new year.',
  },
  {
    slug: 'bhai-dooj',
    nameEnglish: 'Bhai Dooj',
    nameHindi: 'भाई दूज',
    monthIndex: 7,
    tithiRule: 'Kartika Shukla Dwitiya',
    usualWindow: 'October or November, two days after Diwali',
    whatItCelebrates:
      'The last day of the Diwali festival, honouring the bond of brothers and sisters. It recalls Yama visiting his sister Yamuna, who welcomed him with a tilak and a meal.',
    howFamiliesObserve:
      'Brothers visit their sisters, who apply a tilak, perform aarti and cook a special meal, praying for their brother’s long life. It is called Bhau Beej in Maharashtra and Bhai Phonta in Bengal.',
    fastOrFeast: 'Feast: the sister’s home-cooked meal',
    category: 'Major festival',
  },
  {
    slug: 'chhath-puja',
    nameEnglish: 'Chhath Puja',
    nameHindi: 'छठ पूजा',
    monthIndex: 7,
    tithiRule: 'Kartika Shukla Chaturthi to Saptami (main day: Shashthi)',
    usualWindow: 'October or November, about six days after Diwali',
    whatItCelebrates:
      'Thanksgiving to Surya, the Sun god, and Chhathi Maiya for life, health and the harvest. It is the biggest festival of Bihar, Jharkhand and eastern Uttar Pradesh, and of families from there wherever they live.',
    howFamiliesObserve:
      'Over four days (Nahay Khay, Kharna, evening arghya and morning arghya), the vrati keeps a demanding fast, including about 36 hours without water. Standing in a river or pond, they offer arghya to the setting and then the rising sun with bamboo baskets of thekua, fruit and sugarcane.',
    fastOrFeast: 'Very strict fast; thekua and kheer-roti as prasad',
    category: 'Vrat',
  },
  {
    slug: 'gita-jayanti',
    nameEnglish: 'Gita Jayanti',
    nameHindi: 'गीता जयंती',
    monthIndex: 8,
    tithiRule: 'Margashirsha Shukla Ekadashi (Mokshada Ekadashi)',
    usualWindow: 'November or December',
    whatItCelebrates:
      'The day on which, by tradition, Krishna spoke the Bhagavad Gita to Arjuna on the battlefield of Kurukshetra. The Gita’s teaching on doing one’s duty without attachment to results is its focus.',
    howFamiliesObserve:
      'Families and temples read the Gita aloud, sometimes all eighteen chapters in one sitting, and many give copies as gifts. Kurukshetra holds a large celebration, and the Ekadashi fast is kept as usual.',
    fastOrFeast: 'Ekadashi fast',
    category: 'Jayanti',
  },
  {
    slug: 'makar-sankranti',
    nameEnglish: 'Makar Sankranti',
    nameHindi: 'मकर संक्रांति',
    monthIndex: 9,
    tithiRule: 'Solar, not lunar: the day the Sun enters Makara (Capricorn)',
    usualWindow: '14 or 15 January',
    whatItCelebrates:
      'The Sun’s move into Makara, linked with the start of Uttarayan, its northward journey, and with the winter harvest. Because it follows the solar calendar, its Gregorian date barely moves, while its lunar month can be Pausha or Magha.',
    howFamiliesObserve:
      'People take a holy dip, give sesame, jaggery, blankets and grain in charity, and share til-gud sweets. Gujarat fills the sky with kites, Tamil Nadu celebrates Pongal, Punjab lights Lohri bonfires the evening before, Assam has Magh Bihu, and in Uttar Pradesh and Bihar the day is known for khichdi and dahi-chura.',
    fastOrFeast: 'Feast: til-gud, khichdi, pongal and harvest food',
    category: 'Harvest & season',
  },
  {
    slug: 'vasant-panchami',
    nameEnglish: 'Vasant Panchami',
    nameHindi: 'वसंत पंचमी',
    monthIndex: 10,
    tithiRule: 'Magha Shukla Panchami',
    usualWindow: 'January or February',
    whatItCelebrates:
      'The first stirrings of spring and the worship of Saraswati, goddess of learning, music and the arts. Yellow, the colour of mustard fields in bloom, is the colour of the day.',
    howFamiliesObserve:
      'Students place books and instruments before Saraswati for her blessing, and many small children write their first letters on this day (vidyarambh). People wear yellow and cook yellow sweet rice or kesari dishes.',
    fastOrFeast: 'Feast: yellow sweet rice and kesar sweets',
    category: 'Harvest & season',
  },
  {
    slug: 'maha-shivaratri',
    nameEnglish: 'Maha Shivaratri',
    nameHindi: 'महाशिवरात्रि',
    monthIndex: 11,
    tithiRule: 'Phalguna Krishna Chaturdashi (Purnimanta)',
    usualWindow: 'February or March',
    whatItCelebrates:
      'The great night of Shiva. Traditions link it to Shiva’s marriage with Parvati and to his cosmic dance, and it is the most important of the twelve monthly Shivaratris.',
    howFamiliesObserve:
      'Devotees fast, visit Shiva temples, and bathe the Shivling with water, milk and honey while offering bel leaves and dhatura. Many stay awake through the night in four watches (prahar) of worship, chanting “Om Namah Shivaya”.',
    fastOrFeast: 'Day-and-night fast, broken the next morning',
    category: 'Vrat',
    regionalNote: 'Amanta calendars name the same night Magha Krishna Chaturdashi.',
  },
  {
    slug: 'holi',
    nameEnglish: 'Holi',
    nameHindi: 'होली',
    monthIndex: 11,
    tithiRule: 'Holika Dahan on Phalguna Purnima; colours the next day',
    usualWindow: 'Usually March',
    whatItCelebrates:
      'The festival of colours and the end of winter. Holika Dahan recalls the young devotee Prahlad, protected by Vishnu, while his aunt Holika burned; the colours celebrate the playful love of Radha and Krishna.',
    howFamiliesObserve:
      'On the full-moon evening, neighbourhoods light a bonfire and roast new grain in it. The next morning people play with colours and water, then visit friends and relatives with gujiya and thandai. Braj celebrates for days, with Lathmar Holi in Barsana and Nandgaon.',
    fastOrFeast: 'Feast: gujiya, malpua and thandai',
    category: 'Major festival',
  },
];

export const EKADASHIS: readonly Ekadashi[] = [
  { nameEnglish: 'Papmochani', nameHindi: 'पापमोचनी', monthIndex: 0, paksha: 'Krishna' },
  { nameEnglish: 'Kamada', nameHindi: 'कामदा', monthIndex: 0, paksha: 'Shukla' },
  { nameEnglish: 'Varuthini', nameHindi: 'वरूथिनी', monthIndex: 1, paksha: 'Krishna' },
  { nameEnglish: 'Mohini', nameHindi: 'मोहिनी', monthIndex: 1, paksha: 'Shukla' },
  { nameEnglish: 'Apara', nameHindi: 'अपरा', monthIndex: 2, paksha: 'Krishna' },
  { nameEnglish: 'Nirjala', nameHindi: 'निर्जला', monthIndex: 2, paksha: 'Shukla' },
  { nameEnglish: 'Yogini', nameHindi: 'योगिनी', monthIndex: 3, paksha: 'Krishna' },
  { nameEnglish: 'Devshayani', nameHindi: 'देवशयनी', monthIndex: 3, paksha: 'Shukla' },
  { nameEnglish: 'Kamika', nameHindi: 'कामिका', monthIndex: 4, paksha: 'Krishna' },
  { nameEnglish: 'Shravana Putrada', nameHindi: 'श्रावण पुत्रदा', monthIndex: 4, paksha: 'Shukla' },
  { nameEnglish: 'Aja', nameHindi: 'अजा', monthIndex: 5, paksha: 'Krishna' },
  { nameEnglish: 'Parivartini', nameHindi: 'परिवर्तिनी', monthIndex: 5, paksha: 'Shukla' },
  { nameEnglish: 'Indira', nameHindi: 'इंदिरा', monthIndex: 6, paksha: 'Krishna' },
  { nameEnglish: 'Papankusha', nameHindi: 'पापांकुशा', monthIndex: 6, paksha: 'Shukla' },
  { nameEnglish: 'Rama', nameHindi: 'रमा', monthIndex: 7, paksha: 'Krishna' },
  { nameEnglish: 'Devuthani (Prabodhini)', nameHindi: 'देवउठनी (प्रबोधिनी)', monthIndex: 7, paksha: 'Shukla' },
  { nameEnglish: 'Utpanna', nameHindi: 'उत्पन्ना', monthIndex: 8, paksha: 'Krishna' },
  { nameEnglish: 'Mokshada', nameHindi: 'मोक्षदा', monthIndex: 8, paksha: 'Shukla' },
  { nameEnglish: 'Saphala', nameHindi: 'सफला', monthIndex: 9, paksha: 'Krishna' },
  { nameEnglish: 'Pausha Putrada', nameHindi: 'पौष पुत्रदा', monthIndex: 9, paksha: 'Shukla' },
  { nameEnglish: 'Shattila', nameHindi: 'षटतिला', monthIndex: 10, paksha: 'Krishna' },
  { nameEnglish: 'Jaya', nameHindi: 'जया', monthIndex: 10, paksha: 'Shukla' },
  { nameEnglish: 'Vijaya', nameHindi: 'विजया', monthIndex: 11, paksha: 'Krishna' },
  { nameEnglish: 'Amalaki', nameHindi: 'आमलकी', monthIndex: 11, paksha: 'Shukla' },
];

/** Plain-language explainer shown with the Ekadashi table. */
export const EKADASHI_EXPLAINER: readonly string[] = [
  'Ekadashi is the eleventh day of each lunar fortnight, so it comes twice a month: once as the moon grows (Shukla paksha) and once as it wanes (Krishna paksha). That makes 24 in a normal year, each with its own name and story, and 26 in a year with an Adhik Maas. The day is dedicated to Lord Vishnu. Devotees fast, either completely or by avoiding grains and beans, and spend the day in prayer, reading and chanting.',
  'Some Ekadashis carry extra weight. Nirjala Ekadashi in Jyeshtha is kept without even water, and many people who cannot fast every month keep this one. Devshayani Ekadashi in Ashadha marks the start of Chaturmas, the four months when Vishnu is said to rest, and Devuthani Ekadashi in Kartika marks his waking; Tulsi Vivah and the wedding season follow soon after.',
  'The fast is broken the next morning, on Dwadashi, and this breaking is called Parana. Tradition asks that it be done after sunrise and before Dwadashi ends, and many families also wait out Hari Vasara, the first quarter of Dwadashi. Since the tithi can end early in the morning, the right window changes from day to day and from city to city; the Panchang lists the exact Parana time for your location. Breaking the fast too late or too early is believed to reduce its benefit, so it is worth checking.',
  'You may sometimes see Ekadashi listed on two consecutive days. This usually happens when the tithi spans two sunrises: Smarta households generally keep the first day and Vaishnava households (such as ISKCON followers) the second. Neither is wrong; follow your family’s tradition.',
];

/** The two extra Ekadashis of an Adhik Maas. */
export const ADHIK_EKADASHIS: readonly { nameEnglish: string; nameHindi: string }[] = [
  { nameEnglish: 'Padmini (Kamala)', nameHindi: 'पद्मिनी' },
  { nameEnglish: 'Parama', nameHindi: 'परमा' },
];
