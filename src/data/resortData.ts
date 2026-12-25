export const ASSETS = {
  hero_main:
    'https://images.pexels.com/photos/32794531/pexels-photo-32794531.jpeg?auto=compress&cs=tinysrgb&w=2400',
  stay_1:
    'https://images.pexels.com/photos/14667378/pexels-photo-14667378.jpeg?auto=compress&cs=tinysrgb&w=1600',
  stay_2:
    'https://images.pexels.com/photos/30005391/pexels-photo-30005391.jpeg?auto=compress&cs=tinysrgb&w=1600',
  stay_3:
    'https://images.pexels.com/photos/35242807/pexels-photo-35242807.jpeg?auto=compress&cs=tinysrgb&w=1600',
  stay_4:
    'https://images.pexels.com/photos/5041957/pexels-photo-5041957.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_1:
    'https://images.pexels.com/photos/29000313/pexels-photo-29000313.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_2:
    'https://images.pexels.com/photos/16436919/pexels-photo-16436919.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_3:
    'https://images.pexels.com/photos/16436921/pexels-photo-16436921.jpeg?auto=compress&cs=tinysrgb&w=1600',
  inside_4:
    'https://images.pexels.com/photos/14025909/pexels-photo-14025909.jpeg?auto=compress&cs=tinysrgb&w=1600',
  day_1:
    'https://images.pexels.com/photos/22937080/pexels-photo-22937080.jpeg?auto=compress&cs=tinysrgb&w=1600',
  day_2:
    'https://images.pexels.com/photos/29289153/pexels-photo-29289153.jpeg?auto=compress&cs=tinysrgb&w=1600',
  day_3:
    'https://images.pexels.com/photos/11479644/pexels-photo-11479644.jpeg?auto=compress&cs=tinysrgb&w=1600',
  day_4:
    'https://images.pexels.com/photos/31029730/pexels-photo-31029730.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_1:
    'https://images.pexels.com/photos/13004966/pexels-photo-13004966.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_2:
    'https://images.pexels.com/photos/18884386/pexels-photo-18884386.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_3:
    'https://images.pexels.com/photos/33828124/pexels-photo-33828124.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_4:
    'https://images.pexels.com/photos/6127259/pexels-photo-6127259.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_5:
    'https://images.pexels.com/photos/14137306/pexels-photo-14137306.jpeg?auto=compress&cs=tinysrgb&w=1600',
  memory_6:
    'https://images.pexels.com/photos/2724079/pexels-photo-2724079.jpeg?auto=compress&cs=tinysrgb&w=1600',
  story_portrait:
    'https://images.pexels.com/photos/12004337/pexels-photo-12004337.jpeg?auto=compress&cs=tinysrgb&w=1600',
  story_small:
    'https://images.pexels.com/photos/24805069/pexels-photo-24805069.jpeg?auto=compress&cs=tinysrgb&w=1600',
  closing_wide:
    'https://images.pexels.com/photos/5232436/pexels-photo-5232436.jpeg?auto=compress&cs=tinysrgb&w=2400',
  about_wide:
    'https://images.pexels.com/photos/14013191/pexels-photo-14013191.jpeg?auto=compress&cs=tinysrgb&w=2400',
} as const;

export type AssetKey = keyof typeof ASSETS;

export interface Stay {
  slug: string;
  name: string;
  kicker: string;
  category: string;
  tagline: string;
  description: string;
  longDescription: string[];
  samplePrice: number; // ₹ per night, illustrative
  maxGuests: number;
  sizeSqm: number;
  bedLabel: string;
  tint: string;
  tiltDeg: number;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
  amenities: string[];
  highlights: string[];
}

export const STAYS: Stay[] = [
  {
    slug: 'seafoam-verandah-suite',
    name: 'Seafoam Verandah',
    kicker: 'Garden wing',
    category: 'Suite',
    tagline: 'Shuttered light, cane chairs, and sea breeze through the morning.',
    description:
      'An airy ground-floor suite painted in soft lime plaster, opening to a private sit-out beneath young coconut palms.',
    longDescription: [
      'Seafoam Verandah was built for slow mornings when the kettle whistles before anyone checks the clock. Wide wooden shutters swing outward to catch the salty breeze from Benaulim shore, while woven cane armchairs turn the shaded verandah into a quiet reading room.',
      'Inside, cool terrazzo floors meet crisp cotton drapery and warm teak joinery. Every corner feels collected over decades of unhurried coastal summers—never rushed, never crowded.',
    ],
    samplePrice: 11500,
    maxGuests: 2,
    sizeSqm: 44,
    bedLabel: 'King canopy bed',
    tint: '#BFE0D2',
    tiltDeg: -3.2,
    image: ASSETS.stay_1,
    imageAlt: 'Sunlit coastal resort suite exterior surrounded by greenery',
    gallery: [
      {
        src: ASSETS.stay_1,
        alt: 'Seafoam Verandah garden exterior',
        caption: 'Shaded garden edge at late morning',
      },
      {
        src: ASSETS.inside_1,
        alt: 'Sun-washed bedroom interior with soft linens',
        caption: 'Cool plaster walls and crisp cotton bedding',
      },
      {
        src: ASSETS.day_2,
        alt: 'Calm resort seating beside the water',
        caption: 'A quiet table waiting just past the verandah',
      },
    ],
    amenities: [
      'Private shaded verandah',
      'Outdoor rain shower',
      'King canopy bed with cotton linens',
      'Brass filter coffee kettle',
      'Ceiling fan & silent climate control',
      'Woven beach tote & sun hats',
      'Evening turn-down with marigold petals',
      'Complimentary morning breakfast tray',
    ],
    highlights: ['Ground-floor garden access', 'Quiet morning light', 'Up to 2 guests'],
  },
  {
    slug: 'apricot-palm-villa',
    name: 'Apricot Palm Villa',
    kicker: 'Poolside row',
    category: 'Villa',
    tagline: 'Sun-baked terracotta walls with a short barefoot stroll to the water.',
    description:
      'A bright independent villa wrapped in warm apricot tones, featuring a breezy lounge nook and breezy garden patio.',
    longDescription: [
      'Positioned steps from the reflection pool, Apricot Palm Villa catches golden afternoon light across every wall. Louvered doors fold wide so the living room and private deck blend into one open breezy pavilion.',
      'Designed for couples or small families who like long poolside afternoons followed by unhurried card games under warm pendant lanterns.',
    ],
    samplePrice: 16800,
    maxGuests: 4,
    sizeSqm: 68,
    bedLabel: 'King bed + daybeds',
    tint: '#F6BE98',
    tiltDeg: 2.1,
    image: ASSETS.stay_2,
    imageAlt: 'Warm sunlit resort villa framed by palms and blue sky',
    gallery: [
      {
        src: ASSETS.stay_2,
        alt: 'Apricot Palm Villa framed by palm trees',
        caption: 'Warm apricot facade beneath swaying palms',
      },
      {
        src: ASSETS.inside_2,
        alt: 'Comfortable villa lounge with natural wood',
        caption: 'Sunlit sitting corner for afternoon reading',
      },
      {
        src: ASSETS.day_1,
        alt: 'Bright morning light around the pool',
        caption: 'Early swims before the breeze picks up',
      },
    ],
    amenities: [
      'Direct poolside pathway',
      'Twin verandah daybeds',
      'Freestanding soaking tub',
      'Curated Goan tea & spice shelf',
      'Record player with vintage vinyl',
      'Double brass vanity sinks',
      'Private garden hammock',
      'Daily breakfast in the courtyard',
    ],
    highlights: ['Steps from the pool', 'Private lounge nook', 'Up to 4 guests'],
  },
  {
    slug: 'butter-courtyard-bungalow',
    name: 'Butter Bungalow',
    kicker: 'East orchard',
    category: 'Bungalow',
    tagline: 'Honeyed light across courtyard stone, scented with frangipani.',
    description:
      'A playful, generously proportioned bungalow drenched in butter-yellow warmth with a walled private patio.',
    longDescription: [
      'Tucked beside the old mango and frangipani grove, Butter Bungalow holds the morning sun longer than anywhere else on the property. High sloped rafters keep the interiors breezy while hand-painted tiles bring a hint of postcard nostalgia.',
      'Spread out across a sunlit bedroom, a writing desk facing the courtyard, and an alfresco dining corner where late-afternoon chai arrives on a brass tray.',
    ],
    samplePrice: 19200,
    maxGuests: 4,
    sizeSqm: 76,
    bedLabel: 'Two queen beds',
    tint: '#F5DC8C',
    tiltDeg: -1.8,
    image: ASSETS.stay_3,
    imageAlt: 'Cheerful sunlit tropical bungalow surrounded by palms',
    gallery: [
      {
        src: ASSETS.stay_3,
        alt: 'Butter Bungalow surrounded by orchard palms',
        caption: 'Quiet orchard corner painted in golden light',
      },
      {
        src: ASSETS.inside_3,
        alt: 'Inviting bungalow bedroom with vintage touches',
        caption: 'High rafters and warm sunlit timber',
      },
      {
        src: ASSETS.day_3,
        alt: 'Shaded coastal dining terrace',
        caption: 'Alfresco lunches in the orchard breeze',
      },
    ],
    amenities: [
      'Walled private courtyard patio',
      'Two plush queen beds',
      'Writing desk & resort postcards',
      'Deep ceramic soaking bath',
      'Outdoor dining table for four',
      'Handmade botanical bath oils',
      'Bicycles on request',
      'Morning fruit basket & chai',
    ],
    highlights: ['Walled private patio', 'Orchard shade', 'Up to 4 guests'],
  },
  {
    slug: 'marigold-shore-house',
    name: 'Shore House',
    kicker: 'Dune edge',
    category: 'House',
    tagline: 'Two sunlit bedrooms and wide timber decks looking toward the breeze.',
    description:
      'Our largest standalone retreat for families and long-weekend friends who want room to gather barefoot.',
    longDescription: [
      'Set at the quiet western edge of Marigold Palms, Shore House feels like borrowing a cherished family holiday home. Two calm bedrooms flank a breezy central parlor with a long dining table meant for freshly grilled catch and board games.',
      'Listen to the distant surf as lanterns blink on along the timber deck—a fitting place to toast the end of an unhurried week.',
    ],
    samplePrice: 28500,
    maxGuests: 6,
    sizeSqm: 118,
    bedLabel: 'Two king bedrooms + loft',
    tint: '#EBD5CF',
    tiltDeg: 2.9,
    image: ASSETS.stay_4,
    imageAlt: 'Spacious holiday house terrace with warm coastal light',
    gallery: [
      {
        src: ASSETS.stay_4,
        alt: 'Shore House wide terrace in afternoon light',
        caption: 'Generous timber deck catching the evening breeze',
      },
      {
        src: ASSETS.inside_4,
        alt: 'Warm living and bedroom suite interior',
        caption: 'Calm interiors dressed in linen and cane',
      },
      {
        src: ASSETS.day_4,
        alt: 'Golden hour coastal view',
        caption: 'Last light drifting over the palms',
      },
    ],
    amenities: [
      'Two private bedrooms & parlor',
      'Wide sunset timber deck',
      'Long teak dining table for six',
      'Pantry stocked with coastal snacks',
      'Outdoor shower & garden loungers',
      'Board games & linen hammock',
      'Dedicated host desk contact',
      'Complimentary morning spread',
    ],
    highlights: ['Largest family retreat', 'Sunset timber deck', 'Up to 6 guests'],
  },
];

export interface DayMoment {
  id: string;
  time: string;
  title: string;
  script: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const DAY_MOMENTS: DayMoment[] = [
  {
    id: 'day-1',
    time: '07:30 AM',
    title: 'First Dip & Salt Air',
    script: 'Early & bright',
    caption:
      'Step out while the tiles are still cool and the palms are full of morning birds. Warm filter coffee waits under the verandah eaves.',
    image: ASSETS.day_1,
    imageAlt: 'Calm resort morning scene beside clear water',
  },
  {
    id: 'day-2',
    time: '12:30 PM',
    title: 'Long Courtyard Lunch',
    script: 'Slow midday',
    caption:
      'Cold kokum spritzers, charred sourdough, and coastal curries shared at shaded wooden tables while the midday sun turns bright and lazy.',
    image: ASSETS.day_2,
    imageAlt: 'Relaxed sunlit dining corner during the afternoon',
  },
  {
    id: 'day-3',
    time: '04:15 PM',
    title: 'Reading in the Shade',
    script: 'No rush at all',
    caption:
      'Trade schedules for paperbacks, brass pots of cardamom chai, and the gentle rattle of palm fronds overhead.',
    image: ASSETS.day_3,
    imageAlt: 'Shaded tropical lounging spot for a slow afternoon',
  },
  {
    id: 'day-4',
    time: '06:30 PM',
    title: 'Lanterns & Dusk Breeze',
    script: 'Golden hour',
    caption:
      'As the sky softens into apricot and plum, courtyard lamps flicker on and music drifts quietly across the garden paths.',
    image: ASSETS.day_4,
    imageAlt: 'Warm sunset light glowing across the resort grounds',
  },
];

export interface InsideRoom {
  id: string;
  name: string;
  scriptTag: string;
  detail: string;
  spec: string;
  image: string;
  imageAlt: string;
  staySlug: string;
}

export const INSIDE_ROOMS: InsideRoom[] = [
  {
    id: 'inside-1',
    name: 'Linen & Lime Salon',
    scriptTag: 'Morning light',
    detail: 'Breathable plaster walls, wide shuttered windows, and hand-loomed cotton throws.',
    spec: '44 sq m · Verandah',
    image: ASSETS.inside_1,
    imageAlt: 'Sunlit resort room with soft white linens and warm wood tones',
    staySlug: 'seafoam-verandah-suite',
  },
  {
    id: 'inside-2',
    name: 'Cane Parlor Corner',
    scriptTag: 'Afternoon calm',
    detail: 'Woven armchairs, brass reading lamps, and a generous tray ready for coastal tea.',
    spec: '68 sq m · Poolside',
    image: ASSETS.inside_2,
    imageAlt: 'Warm resort sitting room with cane accents and natural daylight',
    staySlug: 'apricot-palm-villa',
  },
  {
    id: 'inside-3',
    name: 'Terrazzo Bath Suite',
    scriptTag: 'Warm soak',
    detail: 'Hand-poured speckle floors, botanical soaps, and natural daylight filtering through leaves.',
    spec: '76 sq m · Orchard',
    image: ASSETS.inside_3,
    imageAlt: 'Serene resort interior room with clean plaster and warm fixtures',
    staySlug: 'butter-courtyard-bungalow',
  },
  {
    id: 'inside-4',
    name: 'The Sunset Loft',
    scriptTag: 'Golden hour',
    detail: 'Tall timber beams catching the last amber rays over the western palm canopy.',
    spec: '118 sq m · Dune edge',
    image: ASSETS.inside_4,
    imageAlt: 'Airy coastal bedroom interior dressed in warm neutral textiles',
    staySlug: 'marigold-shore-house',
  },
];

export interface StoryFact {
  value: number;
  suffix: string;
  label: string;
  note: string;
}

export const STORY_FACTS: StoryFact[] = [
  {
    value: 340,
    suffix: '+',
    label: 'Steps to quiet sand',
    note: 'Sample distance along the palm lane',
  },
  {
    value: 1968,
    suffix: '',
    label: 'Postcard inspiration',
    note: 'Drawn from classic coastal holiday albums',
  },
  {
    value: 14,
    suffix: ' yrs',
    label: 'Of slow hospitality',
    note: 'Sample heritage note for this demo',
  },
];

export interface MemoryCard {
  id: string;
  title: string;
  kicker: string;
  tint: string;
  tiltDeg: number;
  image: string;
  imageAlt: string;
}

export const MEMORIES: MemoryCard[] = [
  {
    id: 'mem-1',
    title: 'Palm shadows',
    kicker: 'Morning',
    tint: '#BFE0D2',
    tiltDeg: -3.5,
    image: ASSETS.memory_1,
    imageAlt: 'Sunlit palm trees swaying overhead at Marigold Palms',
  },
  {
    id: 'mem-2',
    title: 'Poolside calm',
    kicker: 'Midday',
    tint: '#F6BE98',
    tiltDeg: 2.8,
    image: ASSETS.memory_2,
    imageAlt: 'Warm sunlit holiday water reflection',
  },
  {
    id: 'mem-3',
    title: 'Courtyard bloom',
    kicker: 'Garden',
    tint: '#F5DC8C',
    tiltDeg: -2.2,
    image: ASSETS.memory_3,
    imageAlt: 'Bright garden details framed in vintage warmth',
  },
  {
    id: 'mem-4',
    title: 'Salt breeze',
    kicker: 'Shoreline',
    tint: '#EBD5CF',
    tiltDeg: 3.1,
    image: ASSETS.memory_4,
    imageAlt: 'Coastal holiday scene along quiet sand',
  },
  {
    id: 'mem-5',
    title: 'Table for two',
    kicker: 'Dining',
    tint: '#BFE0D2',
    tiltDeg: -2.9,
    image: ASSETS.memory_5,
    imageAlt: 'Intimate holiday meal setting in warm light',
  },
  {
    id: 'mem-6',
    title: 'Amber dusk',
    kicker: 'Evening',
    tint: '#F6BE98',
    tiltDeg: 2.4,
    image: ASSETS.memory_6,
    imageAlt: 'Golden sunset light closing the day by the coast',
  },
];

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  timeLabel: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  tint: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    number: '01.',
    title: 'Shoreline Bicycle Rides',
    timeLabel: 'Best at sunrise',
    description:
      'Borrow a vintage step-through bicycle with a cane basket and cruise quiet lanes shaded by coconut groves down to the morning market.',
    details: ['Hand-drawn lane map included', 'Packed thermos of iced lime', 'Guided option on request'],
    image: ASSETS.day_1,
    imageAlt: 'Sunny coastal morning perfect for cycling',
    tint: '#BFE0D2',
  },
  {
    id: 'exp-2',
    number: '02.',
    title: 'Courtyard Spice Kitchen',
    timeLabel: 'Midday table',
    description:
      'A seasonal coastal menu built around market catch, fresh grated coconut, charred sourdough, and small-batch pickles served under canvas umbrellas.',
    details: ['Vegetarian & coastal dishes', 'Afternoon chai & sweet cakes', 'Private verandah tray option'],
    image: ASSETS.day_2,
    imageAlt: 'Relaxed courtyard dining table at midday',
    tint: '#F6BE98',
  },
  {
    id: 'exp-3',
    number: '03.',
    title: 'Slow Reading Verandah',
    timeLabel: 'Any afternoon',
    description:
      'Our garden library holds travel writing, vintage photography books, board games, and brass stationery so you can actually mail a postcard home.',
    details: ['Complimentary resort postcards', 'Stamps at the welcome desk', 'Shaded cane loungers'],
    image: ASSETS.day_3,
    imageAlt: 'Quiet shaded lounging space with tropical leaves',
    tint: '#F5DC8C',
  },
  {
    id: 'exp-4',
    number: '04.',
    title: 'Golden Hour Lanterns',
    timeLabel: 'Every sunset',
    description:
      'Gather barefoot by the water edge when the sky turns coral and plum. Warm marigold garlands, acoustic records, and easy conversation carry the evening.',
    details: ['Kokum & citrus refreshments', 'Vinyl playlists by the deck', 'Stargazing blankets on cooler nights'],
    image: ASSETS.day_4,
    imageAlt: 'Warm sunset light glowing across the coast',
    tint: '#EBD5CF',
  },
  {
    id: 'exp-5',
    number: '05.',
    title: 'Botanical Courtyard Walks',
    timeLabel: 'Morning breeze',
    description:
      'Wander through frangipani trees, jasmine hedges, and kitchen herb beds with our caretaker to learn what grows through the coastal seasons.',
    details: ['40-minute unhurried stroll', 'Fresh marigold clipping', 'Herbal infusion afterward'],
    image: ASSETS.memory_3,
    imageAlt: 'Garden courtyard blooms in warm morning light',
    tint: '#BFE0D2',
  },
  {
    id: 'exp-6',
    number: '06.',
    title: 'Postcard Dusk Picnic',
    timeLabel: 'By request',
    description:
      'We pack a woven basket with linen mats, chilled fruit, savoury puffs, and glass tumblers for a simple picnic along the dune grass.',
    details: ['Arranged with a day’s notice', 'Reusable linen & enamelware', 'Best for two to six guests'],
    image: ASSETS.memory_6,
    imageAlt: 'Golden evening sky along the tropical coast',
    tint: '#F6BE98',
  },
];

export const HOME_COPY = {
  heroScript: 'Sunlit & unhurried',
  heroHeadlineLine1: 'Collect slow',
  heroHeadlineLine2: 'holiday mornings',
  heroSub:
    'A playful, postcard-warm resort tucked beneath coconut palms on Benaulim shore—built for bare feet, long lunches, and quiet rooms.',
  staysKicker: 'Stay postcards',
  staysTitle: 'Pick your sunny corner',
  staysSub:
    'Four distinct moods dressed in seafoam, apricot, butter, and blush. Every price below is a sample ₹ estimate per night.',
  dayKicker: 'A day here',
  dayTitle: 'From first dip to lantern dusk',
  daySub: 'Scroll slowly through one ordinary, wonderfully unhurried day at Marigold Palms.',
  insideKicker: 'Inside',
  insideTitle: 'Quiet rooms, ruled with warmth',
  insideSubHover: 'Move across a room name to peek inside.',
  insideSubTouch: 'Tap a room name to open a glimpse below.',
  storyKicker: 'Our story',
  storyTitle: 'Made to feel like a favourite postcard',
  storyBody:
    'Marigold Palms was sketched with vintage holiday albums on the table: wide rectangular shutters, breezy verandahs, hand-tinted paper stocks, and generous hospitality without the fuss. Nothing hurried, nothing over-polished—just warm sun, good coffee, and birds gliding over the palms.',
  memoriesKicker: 'Memories',
  memoriesTitle: 'Snapshots from the album',
  memoriesSub: 'Drag across the strip or pause on any card to look closer.',
  closingScript: 'Write to us',
  closingTitle: 'Save a sunny week for yourself',
  closingSub:
    'Send a stay request with your preferred dates. We will call you directly to confirm availability and tailor the details.',
  closingCta: 'Request to book',
} as const;

export const ABOUT_COPY = {
  script: 'Since the first postcard',
  title: 'A holiday home wearing resort shoes',
  intro:
    'We wanted to build a coastal stay that feels warmer than a glass hotel and lighter than a museum—somewhere you can leave sandy sandals by the door and still find linen sheets waiting inside.',
  wideCaption: 'Morning light across the Marigold Palms grounds',
  ethos: [
    {
      number: '01.',
      title: 'Rectangular frames, honest lines',
      body: 'No theatrical arches or gilded lobbies. Just lime plaster, teak shutters, cool terrazzo, and wide rectangular views framed toward the palms.',
    },
    {
      number: '02.',
      title: 'Human calls, never cold portals',
      body: 'Every stay starts with a simple request. Our desk reads your dates and calls you personally to talk through the details.',
    },
    {
      number: '03.',
      title: 'Playful vintage colour',
      body: 'Seafoam verandahs, apricot walls, butter-yellow shutters, and coral details—borrowed straight from sun-faded travel albums.',
    },
  ],
} as const;
