import {
  ExperienceItem,
  HotelAmenity,
  PolicyContent,
  PolicyKey,
  QuizQuestion,
  Room,
} from '../types/hotel';

export const BRAND_ASSETS = {
  lifestyleCouple: './assets/aistudio/CHECK-IN_KA_NA_aec6169f.jpg',
  brandPlaque: './assets/aistudio/CHECK-IN_KA_NA_e24838e9.png',
  crestNoBg: './assets/aistudio/no_background_logo_6ab8d6b5.png',
  heroTerrace: './src/assets/images/hero_urban_sanctuary_1796851662926.jpg',
};

export const ROOMS: Room[] = [
  {
    id: 'emerald-retreat',
    code: 'ROOM 01',
    name: 'The Emerald Retreat',
    subtitle: 'Intimate Limewash King Room',
    capacityLabel: '2 Guests',
    maxGuests: 2,
    sizeSqm: 34,
    bedConfig: '1 King Bed in Organic Linen',
    ratePerNight: 4500,
    image: './src/assets/images/room_emerald_retreat_1796851662429.jpg',
    imageAlt:
      'The Emerald Retreat bedroom featuring a deep forest green limewash wall, walnut king bedframe, brass sconces, and tropical plant beside a tall window.',
    amenities: [
      '34 sqm Sanctuary',
      'Deep Forest Limewash',
      'Rainfall Shower',
      'Ivory Linen & Robes',
      'Acoustic Window Seal',
    ],
    description:
      'Designed for restorative solo resets and unhurried nights for two. Hand-troweled emerald limewash walls, warm walnut joinery, and acoustic glazing hush the city outside.',
    highlights: [
      'Signature Unpeeling Arrival Ritual with calamansi welcome tonic',
      'Two weighted Ivory Sanctuary Robes embroidered with the golden crest',
      'Dedicated teak writing ledge with 1 Gbps private fiber Wi-Fi',
      'Curated minibar featuring artisanal Filipino roast & caramelized snacks',
    ],
  },
  {
    id: 'canopy-suite',
    code: 'ROOM 02',
    name: 'The Canopy Suite',
    subtitle: 'Corner Lounge & Garden Terrace Suite',
    capacityLabel: '2–4 Guests',
    maxGuests: 4,
    sizeSqm: 56,
    bedConfig: '1 King Bed + Teak Daybed Lounge',
    ratePerNight: 6800,
    image: './src/assets/images/room_canopy_suite_1796851663103.jpg',
    imageAlt:
      'The Canopy Suite showing a sunlit teak daybed lounge, travertine coffee table, linen bedroom alcove, and sliding glass doors opening onto tropical greenery.',
    amenities: [
      '56 sqm Corner Suite',
      'Private Canopy Terrace',
      'Teak Daybed Lounge',
      'Deep Soaking Tub',
      'Pour-Over Coffee Bar',
    ],
    description:
      'A breezy corner sanctuary framed by living palms. Slide open the timber-trimmed terrace doors for morning French press coffee, or linger inside the separate lounge well past checkout.',
    highlights: [
      'Private planted veranda overlooking the urban courtyard canopy',
      'Separate living lounge with convertible full-length teak daybed',
      'Full Apothecary Bath Collection with calamansi, vetiver & cedar notes',
      'Complimentary Sanctuary Table breakfast pairing for two',
    ],
  },
  {
    id: 'grand-sanctuary',
    code: 'ROOM 03',
    name: 'The Grand Sanctuary',
    subtitle: 'Penthouse Plunge & Dining Residence',
    capacityLabel: 'Up to 6 Guests',
    maxGuests: 6,
    sizeSqm: 108,
    bedConfig: '2 King Bedrooms + Dining Salon',
    ratePerNight: 9500,
    image: './src/assets/images/room_grand_sanctuary_1796851663829.jpg',
    imageAlt:
      'The Grand Sanctuary penthouse residence with dark forest green paneling, six-seat walnut dining table, ivory sectional, and private plunge pool terrace at dusk.',
    amenities: [
      '108 sqm Residence',
      'Private Plunge Pool',
      '6-Seat Walnut Dining',
      'Dual En-Suite Baths',
      'Dedicated Host Desk',
    ],
    description:
      'Our flagship two-bedroom urban penthouse built for intimate celebrations, creative offsites, and restorative group stays—complete with a heated plunge terrace and six-seat dining room.',
    highlights: [
      'Private heated garden plunge terrace with city skyline dusk views',
      'Six-seat walnut dining salon for private Sanctuary Table tastings',
      'Priority Lovers’ Do-Not-Disturb Concierge & late 2:00 PM departure',
      'Weighted Emerald Keycards & bespoke welcome vinyl curation',
    ],
  },
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'The Art of Unwinding',
    description:
      'Acoustic sanctuaries wrapped in forest limewash, warm teak, and living tropical foliage that slow your pulse the moment the elevator doors open.',
  },
  {
    number: '02',
    title: 'The Pleasure of Togetherness',
    description:
      'Generous daybeds, unhurried room-service trays, and private terraces crafted for slow mornings, playful conversation, and zero schedule pressure.',
  },
  {
    number: '03',
    title: 'The Business of Balance',
    description:
      'Thoughtful ergonomic lighting, whisper-quiet study nooks, and symmetrical fiber connectivity so deep focus and deep rest coexist effortlessly.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'arrival',
    eyebrow: '01 — ARRIVAL',
    title: 'The Unpeeling Arrival Ritual',
    summary:
      'Skip the stiff lobby queue. Arrive to chilled calamansi-mint tonic, warm caramelized banana bites, and your weighted emerald keycard waiting on a teak tray.',
    detail: 'Served daily upon check-in · Lobby Courtyard & In-Suite',
    visualType: 'photo',
    image: './assets/aistudio/1_a27b7aa9.png',
    imageAlt:
      'Chilled botanical welcome drink in crystal glassware, rolled towel, and engraved brass CHECK-IN KA NA keycard with wooden fob on a dark slate arrival tray.',
    imagePosition: 'object-center',
  },
  {
    id: 'privacy',
    eyebrow: '02 — PRIVACY',
    title: "Lovers' Do-Not-Disturb Concierge",
    summary:
      'Flip your brushed-brass door crest and every request turns silent. Breakfast trays, extra linens, and evening desserts wait discreetly in your private pass-through alcove.',
    detail: '24/7 Silent Pass-Through · Zero Knock Guarantee',
    visualType: 'photo',
    image: './assets/aistudio/2_e391c6b8.png',
    imageAlt:
      'Evening turndown inside a serene sanctuary suite with warm bedside lamps, glowing candle, woven throw blanket, and illuminated tropical palms outside floor-to-ceiling glass.',
    imagePosition: 'object-center',
  },
  {
    id: 'dining',
    eyebrow: '03 — DINING',
    title: 'The Sanctuary Table',
    summary:
      'Candlelit Filipino-modern comfort plates, single-origin French press brews, and our signature warm saba caramel skillet served on the lantern veranda or in your robe.',
    detail: '6:30 AM – 11:00 PM · Veranda & Private Suite Service',
    visualType: 'photo',
    image: './assets/aistudio/3_35377c81.png',
    imageAlt:
      'Sunlit teak dining table at The Sanctuary Table set with artisan stoneware breakfast plates, pour-over coffee carafe, brushed brass cutlery, and forest green tropical walls.',
    imagePosition: 'object-center',
  },
  {
    id: 'focus',
    eyebrow: '04 — FOCUS',
    title: "Founder's Quiet Hours",
    summary:
      'From 7:00 AM to 11:00 AM, the conservatory lounge shifts into a whisper-only workspace with solid teak desks, acoustic drapes, and bottomless pour-over service.',
    detail: 'Daily 7:00 AM – 11:00 AM · Conservatory Study',
    visualType: 'photo',
    image: './assets/aistudio/4_9fc4491f.png',
    imageAlt:
      'Sunlit conservatory study with a solid oak writing desk, brushed brass task lamp, open journal, ceramic coffee mug, cream armchair, and indoor tropical greenery.',
    imagePosition: 'object-center',
  },
];

export const HOTEL_AMENITIES: HotelAmenity[] = [
  {
    id: 'pool-area',
    category: 'pool',
    eyebrow: '01 — POOL AREA',
    title: 'The Emerald Canopy Pool',
    hours: '6:00 AM – 10:00 PM Daily',
    accessLabel: 'Complimentary for Hotel Guests',
    description:
      'A heated saltwater courtyard lap and plunge pool bordered by honed travertine, living palms, and shaded teak loungers with silent poolside refreshment service.',
    highlights: [
      'Heated Saltwater Lap Pool',
      'Teak Sun Loungers & Cabanas',
      'Botanical Poolside Tonic Service',
    ],
    image: './src/assets/images/amenity_pool_area_1796926031459.jpg',
    imageAlt:
      'Tropical-modern courtyard infinity pool surrounded by lush palms, travertine pool deck, walnut teak loungers, and emerald limewash walls in golden afternoon sunlight.',
  },
  {
    id: 'sanctuary-spa',
    category: 'spa',
    eyebrow: '02 — SPA & WELLNESS',
    title: 'Kalma Sanctuary Spa',
    hours: '9:00 AM – 10:00 PM Daily',
    accessLabel: 'By Suite Reservation',
    description:
      'Private limewash treatment suites offering traditional Filipino hilot bodywork, warm cedar hydrotherapy soaking baths, and calming vetiver-calamansi aromatherapy.',
    highlights: [
      'Private Cedar Soaking Baths',
      'Filipino Hilot & Deep Tissue',
      'Herbal Steam & Acoustic Calm',
    ],
    image: './src/assets/images/amenity_sanctuary_spa_1796926031371.jpg',
    imageAlt:
      'Intimate botanical spa suite with forest green limewash walls, warm cedar soaking tub filled with tropical flowers, travertine basin, and glowing lantern light.',
  },
  {
    id: 'conservatory-gym',
    category: 'gym',
    eyebrow: '03 — GYM & MOVEMENT',
    title: 'The Conservatory Gym',
    hours: '24/7 Keycard Access',
    accessLabel: 'All-Stay Access Included',
    description:
      'A daylight-filled glasshouse movement studio outfitted with handcrafted walnut free weights, cardio treadmills, reformer Pilates equipment, and chilled eucalyptus towels.',
    highlights: [
      'Walnut & Brass Free Weights',
      'Reformer Pilates & Yoga Mats',
      'Cardio Rigs & Chilled Towels',
    ],
    image: './src/assets/images/amenity_conservatory_gym_1796926030593.jpg',
    imageAlt:
      'Sunlit glass conservatory hotel gym with handcrafted walnut dumbbell rack, treadmills, reformer Pilates machine, and indoor tropical greenery.',
  },
  {
    id: 'event-venues',
    category: 'events',
    eyebrow: '04 — EVENT VENUES',
    title: 'Acacia Courtyard & Salon',
    hours: 'Flexible Daytime & Evening Hosting',
    accessLabel: 'Up to 60 Guests Seated',
    description:
      'Convertible steel-framed glass salon and lantern-lit botanical courtyard tailored for intimate weddings, founder offsites, private tastings, and milestone dinners.',
    highlights: [
      'Private Courtyard & Glass Salon',
      'Bespoke Sanctuary Table Catering',
      'Integrated Audio & Ambient Lighting',
    ],
    image: './src/assets/images/amenity_event_venues_1796926032891.jpg',
    imageAlt:
      'Boutique hotel garden courtyard and glass conservatory salon at dusk with a long walnut banquet table, brass candlesticks, and overhanging tropical foliage.',
  },
];

export const GUEST_JOURNEY_STEPS = [
  {
    step: '01',
    name: '01 The Arrival',
    description:
      'Step off the city street into shaded palms, cool travertine, and your chilled calamansi welcome ritual.',
  },
  {
    step: '02',
    name: '02 The Settling In',
    description:
      'Trade street shoes for heavy ivory robes, calibrate the warm dimmers, and let the acoustic glass close out the traffic.',
  },
  {
    step: '03',
    name: '03 The Slow Evening',
    description:
      'Share a candlelit dinner on the fern terrace or request silent pass-through room service behind a brass Do-Not-Disturb sign.',
  },
  {
    step: '04',
    name: '04 The Quiet Morning',
    description:
      'Wake to filtered sunlight through canopy leaves, French press coffee, and caramelized saba pancakes in bed.',
  },
  {
    step: '05',
    name: '05 The Farewell',
    description:
      'Unhurried midday checkout with a letterpress keepsake note and a standing invitation for one more night.',
  },
];

export const SEAMLESS_HOSPITALITY_ITEMS = [
  {
    code: '01',
    title: 'Seamless Digital Booking',
    description:
      'Real-time calendar clarity, transparent PHP nightly rates, and instant stay confirmation with zero hidden resort surcharges.',
  },
  {
    code: '02',
    title: 'Smart Guest Experience',
    description:
      'Preset your room lighting warmth, pillow firmness, and arrival beverage temperature before your flight or drive arrives.',
  },
  {
    code: '03',
    title: 'Connected Workspaces',
    description:
      'Dedicated VLAN private Wi-Fi per suite, recessed brass power outlets at every daybed, and whisper-quiet morning study access.',
  },
  {
    code: '04',
    title: 'Personalized Hospitality',
    description:
      'Notes remembered naturally—from your preferred milk pour-over ratio to anniversary surprises arranged without awkward scripts.',
  },
  {
    code: '05',
    title: 'Digital Guest Assistance',
    description:
      'Direct message our sanctuary hosts anytime for silent pass-through requests, local dining tables, or late departure extensions.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'companion',
    prompt: 'Who is joining you on this escape?',
    options: [
      {
        id: 'solo-or-partner',
        label: 'Just me, or a quiet escape for two',
        hint: 'Intimate, cocooned, and deliberately unhurried',
        scores: { 'emerald-retreat': 3, 'canopy-suite': 1, 'grand-sanctuary': 0 },
      },
      {
        id: 'pair-with-space',
        label: 'My partner or close friend needing lounge room',
        hint: 'Morning coffee on the terrace plus room to stretch out',
        scores: { 'emerald-retreat': 1, 'canopy-suite': 3, 'grand-sanctuary': 1 },
      },
      {
        id: 'group-gathering',
        label: 'A small crew or family celebration (up to 6)',
        hint: 'Shared dinners, plunge pool dusk hours, and two suites',
        scores: { 'emerald-retreat': 0, 'canopy-suite': 1, 'grand-sanctuary': 3 },
      },
    ],
  },
  {
    id: 'rhythm',
    prompt: 'What does your ideal afternoon inside the sanctuary look like?',
    options: [
      {
        id: 'deep-rest',
        label: 'Curtains drawn, reading sconce lit, zero interruptions',
        hint: 'Pure sensory quiet with acoustic stillness',
        scores: { 'emerald-retreat': 3, 'canopy-suite': 1, 'grand-sanctuary': 0 },
      },
      {
        id: 'breezy-balcony',
        label: 'Daybed lounging with fresh palms and a deep soak',
        hint: 'Indoor-outdoor tropical flow and warm afternoon light',
        scores: { 'emerald-retreat': 1, 'canopy-suite': 3, 'grand-sanctuary': 1 },
      },
      {
        id: 'hosted-dusk',
        label: 'Plunge pool dips followed by a private six-seat dinner',
        hint: 'Penthouse living built for lingering together',
        scores: { 'emerald-retreat': 0, 'canopy-suite': 1, 'grand-sanctuary': 3 },
      },
    ],
  },
  {
    id: 'ritual',
    prompt: 'Which sanctuary ritual matters most to your stay?',
    options: [
      {
        id: 'quiet-focus',
        label: 'A calm writing ledge, crisp linen, and restorative sleep',
        hint: 'Clean simplicity with tactile craft',
        scores: { 'emerald-retreat': 3, 'canopy-suite': 1, 'grand-sanctuary': 0 },
      },
      {
        id: 'slow-morning',
        label: 'Pour-over coffee in robes on a private green terrace',
        hint: 'Unhurried mornings above the urban treeline',
        scores: { 'emerald-retreat': 0, 'canopy-suite': 3, 'grand-sanctuary': 2 },
      },
      {
        id: 'concierge-luxury',
        label: 'Private dining service and late afternoon poolside hours',
        hint: 'Full-residence hospitality with skyline views',
        scores: { 'emerald-retreat': 0, 'canopy-suite': 1, 'grand-sanctuary': 3 },
      },
    ],
  },
];

export const POLICIES: Record<PolicyKey, PolicyContent> = {
  privacy: {
    key: 'privacy',
    eyebrow: 'SANCTUARY POLICY',
    title: 'Privacy Notice',
    sections: [
      {
        heading: 'Static Prototype Notice',
        body: 'This website is a self-contained static prototype for CHECK-IN KA NA — Urban Nature Sanctuary. No booking inquiries, quiz responses, or contact form submissions are transmitted to an external server or stored beyond your current browser session.',
      },
      {
        heading: 'Guest Discretion Standard',
        body: 'In live sanctuary operations, guest preferences, arrival rituals, and Lovers’ Do-Not-Disturb concierge requests are handled with strict confidentiality and never shared with third-party marketers.',
      },
      {
        heading: 'Local Preferences',
        body: 'Your selected Light or Dark appearance preference may be saved locally in your browser storage solely to preserve visual comfort between page reloads.',
      },
    ],
  },
  booking: {
    key: 'booking',
    eyebrow: 'RESERVATION GUIDE',
    title: 'Booking Information',
    sections: [
      {
        heading: 'Check-In & Unhurried Departure',
        body: 'Standard sanctuary check-in begins at 3:00 PM with our complimentary Unpeeling Arrival Ritual. Standard departure is 12:00 PM, with complimentary late checkout until 2:00 PM for Grand Sanctuary bookings.',
      },
      {
        heading: 'Rates & Currency',
        body: 'All illustrative nightly rates are displayed in Philippine Pesos (₱). Stay estimates multiply the nightly room rate by the selected number of nights and rooms.',
      },
      {
        heading: 'Illustrative Availability',
        body: 'Dates marked with a strikethrough in the reservation calendar illustrate sample fully-booked sanctuary nights for demonstration purposes.',
      },
    ],
  },
  terms: {
    key: 'terms',
    eyebrow: 'SANCTUARY ETIQUETTE',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Quiet Sanctuary Atmosphere',
        body: 'CHECK-IN KA NA is curated as an urban nature sanctuary. Quiet hours are observed across shared conservatory lounges from 10:00 PM to 11:00 AM daily.',
      },
      {
        heading: 'Suite Occupancy',
        body: 'The Emerald Retreat accommodates up to 2 guests, The Canopy Suite accommodates 2–4 guests, and The Grand Sanctuary accommodates up to 6 guests comfortably.',
      },
      {
        heading: 'Prototype Disclaimer',
        body: 'Confirmation numbers generated inside this interactive prototype are simulated references and do not constitute a paid hotel reservation.',
      },
    ],
  },
};
