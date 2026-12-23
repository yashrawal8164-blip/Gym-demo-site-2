/**
 * Centralized Club Configuration
 * --------------------------------------------------------------------------
 * Edit ANY business detail here — gym name, WhatsApp number, phone, address,
 * Instagram link, operating hours, pricing tiers, trainers, programs, or
 * gallery items — and the entire website updates automatically.
 */

// Generated high-contrast gym photography stored locally inside /src/assets/images/
export const CLUB_MEDIA = {
  heroFloor: '/src/assets/images/hero_ironforge_floor_1797990787027.jpg',
  strengthDeadlift: '/src/assets/images/strength_barbell_lift_1797990787706.jpg',
  conditioningTurf: '/src/assets/images/conditioning_turf_zone_1797990787442.jpg',
  freeWeights: '/src/assets/images/hypertrophy_free_weights_1797990788475.jpg',
  coachMale: '/src/assets/images/coach_portrait_male_1797990787403.jpg',
  coachFemale: '/src/assets/images/coach_portrait_female_1797990787804.jpg',
} as const;

export const CLUB_INFO = {
  name: 'IRONFORGE FITNESS CLUB',
  shortName: 'IRONFORGE',
  tagline: 'Strength · Conditioning · Discipline',
  heroHeadlineLine1: 'BUILD YOUR STRENGTH.',
  heroHeadlineLine2: 'DEFINE YOUR LIMITS.',
  heroSubtext:
    'A disciplined strength and conditioning facility engineered with competition racks, turf lanes, and structured coaching — open every day from dawn to night.',
  // Edit this placeholder number with your country code (digits only inside wa.me URL)
  whatsappNumber: '0010020304',
  phoneDisplay: '0010020304',
  email: 'demo@yourgym.com',
  cityLabel: 'Virar West, Mumbai (Demo)',
  addressLine1: 'Unit 00, Sample Fitness Plaza, Station Road, Virar West',
  addressLine2: 'Mumbai Metropolitan Region, Maharashtra 401303 (Demo Address)',
  fullAddress:
    'Unit 00, Sample Fitness Plaza, Station Road, Virar West, Mumbai Metropolitan Region, Maharashtra 401303 (Demo Address)',
  instagramHandle: '@yourgymname',
  instagramUrl: 'https://instagram.com/yourgymname',
  hoursSummary: '05:00 - 22:30',
  hoursBreakdown: [
    { days: 'Monday – Friday', time: '05:00 – 22:30' },
    { days: 'Saturday', time: '06:00 – 21:00' },
    { days: 'Sunday', time: '07:00 – 19:00' },
  ],
  // Keyless Google Maps iframe query + external directions link (general Virar West area)
  mapQuery: 'Virar West, Maharashtra',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Virar%20West%2C%20Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Virar+West%2C+Maharashtra',
  currencySymbol: '₹',
  pricingDisclaimer: 'Sample prices shown for demonstration. Confirm exact current rates via WhatsApp.',
} as const;

/**
 * Builds a pre-filled WhatsApp click-to-chat URL without any backend or API keys.
 */
export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = CLUB_INFO.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export const KEY_STATS: StatItem[] = [
  {
    value: '08',
    label: 'Disciplines',
    detail: 'Structured training tracks',
  },
  {
    value: '05:00 – 22:30',
    label: 'Hours',
    detail: 'Daily training floor access',
  },
  {
    value: '03',
    label: 'Simple Tiers',
    detail: 'Transparent sample plans',
  },
];

export const ABOUT_CONTENT = {
  heading: 'Built for Serious Work, Not Distraction',
  paragraphs: [
    'Ironforge Fitness Club was designed around one conviction: measurable physical progress comes from calibrated equipment, consistent coaching, and a focused room free from gimmickry.',
    'From 12 competition squat racks and a dedicated deadlift deck to a 25-meter conditioning turf lane, every square foot supports purposeful strength, hypertrophy, and metabolic work.',
  ],
  standards: [
    {
      number: '01',
      title: 'Calibrated Iron',
      copy: 'Competition barbells, urethane bumper plates, and dumbbells stocked in full 2.5 kg jumps up to 50 kg.',
    },
    {
      number: '02',
      title: 'Coached Floor',
      copy: 'Certified strength coaches on the floor during peak hours for form checks, warm-ups, and spotting.',
    },
    {
      number: '03',
      title: 'Zero Overcrowding',
      copy: 'Capped monthly intakes keep wait times low across racks, cable stacks, and turf sled lanes.',
    },
  ],
} as const;

export interface TrainingProgram {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  intensity: string;
  sessionsPerWeek: string;
  summary: string;
  description: string;
  focusPoints: string[];
  equipment: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'strength',
    number: '01',
    title: 'Strength Foundations',
    category: 'Barbell',
    duration: '60 min',
    intensity: 'High',
    sessionsPerWeek: '4 days / wk',
    summary: 'Progressive barbell blocks centered on squat, bench press, deadlift, and overhead press mechanics.',
    description:
      'Built for lifters who want real, trackable strength gains. Every 8-week cycle follows structured percentage progressions, accessory stability work, and tempo control coached closely on the platform.',
    focusPoints: [
      'Compound lift technical breakdown and bracing drills',
      'Periodized load progression with tracked PR logs',
      'Posterior chain and grip resilience accessories',
    ],
    equipment: 'Power racks, calibrated plates, chalk stations, Olympic bars',
    image: CLUB_MEDIA.strengthDeadlift,
    imageAlt: 'Athlete preparing a heavy barbell deadlift with chalk dust',
    imagePosition: 'object-center',
  },
  {
    id: 'hypertrophy',
    number: '02',
    title: 'Hypertrophy Lab',
    category: 'Muscle Build',
    duration: '60–75 min',
    intensity: 'Moderate – High',
    sessionsPerWeek: '5 days / wk',
    summary: 'High-volume upper/lower and push-pull-legs splits designed for balanced muscular development.',
    description:
      'Precision isolation paired with mechanical tension compounds. Programming regulates weekly set volume, rest intervals, and proximity to failure so every session drives lean tissue growth without joint burnout.',
    focusPoints: [
      'Controlled eccentric tempo and full range of motion',
      'Balanced bilateral and unilateral cable selection',
      'Weekly volume adjustments matched to recovery',
    ],
    equipment: 'Dumbbell wall, dual adjustable cables, plate-loaded machines',
    image: CLUB_MEDIA.freeWeights,
    imageAlt: 'Row of matte black dumbbells along a concrete gym wall',
    imagePosition: 'object-left',
  },
  {
    id: 'fat-loss',
    number: '03',
    title: 'Metabolic Fat Loss',
    category: 'Body Recomp',
    duration: '45 min',
    intensity: 'High',
    sessionsPerWeek: '4–5 days / wk',
    summary: 'Strength-preserving circuits combined with interval energy-system blocks for sustainable fat loss.',
    description:
      'Rather than exhausting crash cardio, this track keeps resistance training central while layering dense supersets, sled pushes, and rowing intervals that elevate calorie output and protect lean muscle.',
    focusPoints: [
      'Heart-rate zone intervals paired with compound lifts',
      'Practical daily movement and protein target guidance',
      'Bi-weekly composition check-ins to track progress',
    ],
    equipment: 'Air bikes, rowers, kettlebells, turf sleds',
    image: CLUB_MEDIA.conditioningTurf,
    imageAlt: 'Conditioning turf lane equipped with push sled and battle ropes',
    imagePosition: 'object-center',
  },
  {
    id: 'functional',
    number: '04',
    title: 'Functional Athletic',
    category: 'Performance',
    duration: '50 min',
    intensity: 'High',
    sessionsPerWeek: '3–4 days / wk',
    summary: 'Multi-planar movement patterns combining carries, rotational core work, and explosive sled drives.',
    description:
      'Designed to build strength you can actually use outside the gym. Training balances unilateral stability, loaded carries, agility footwork, and power transfer across three planes of motion.',
    focusPoints: [
      'Farmer carries, sandbag holds, and sled marches',
      'Rotational and anti-rotation trunk stability work',
      'Single-leg balance and explosive plyometric steps',
    ],
    equipment: '25m turf lane, pull-up rig, battle ropes, medicine balls',
    image: CLUB_MEDIA.conditioningTurf,
    imageAlt: 'Functional pull-up rig and coiled battle ropes over black rubber flooring',
    imagePosition: 'object-left',
  },
  {
    id: 'conditioning',
    number: '05',
    title: 'Engine Conditioning',
    category: 'Endurance',
    duration: '45 min',
    intensity: 'Very High',
    sessionsPerWeek: '3 days / wk',
    summary: 'Aerobic base development and anaerobic threshold sessions for relentless work capacity.',
    description:
      'Build the cardio engine to recover faster between heavy sets and sustain peak output longer. Blocks alternate Zone 2 steady pacing with crisp anaerobic sprints on turf and ergometers.',
    focusPoints: [
      'Structured aerobic base pacing intervals',
      'Lactate threshold repeats on erg and prowler sled',
      'Breathing cadence and rapid down-regulation recovery',
    ],
    equipment: 'Assault bikes, sled track, heavy ropes, interval timers',
    image: CLUB_MEDIA.heroFloor,
    imageAlt: 'Moody architectural strength floor lined with power racks and lighting',
    imagePosition: 'object-center',
  },
  {
    id: 'mobility',
    number: '06',
    title: 'Mobility & Recovery',
    category: 'Longevity',
    duration: '40 min',
    intensity: 'Low – Moderate',
    sessionsPerWeek: '2–3 days / wk',
    summary: 'Active joint range training, thoracic decompression, and hip/ankle prep for pain-free lifting.',
    description:
      'Strength requires usable range of motion. This guided session blends end-range isometric strength, controlled articular rotations, and breath-led tissue down-regulation to keep you lifting year-round.',
    focusPoints: [
      'Ankle dorsiflexion and hip opener flows for deeper squats',
      'Shoulder capsule stability for safe overhead pressing',
      'Targeted lower-back decompression and breath work',
    ],
    equipment: 'Stretch mats, mobility bands, foam rollers, steel bars',
    image: CLUB_MEDIA.freeWeights,
    imageAlt: 'Quiet corner of the matte black weight room with soft grazing light',
    imagePosition: 'object-right',
  },
  {
    id: 'olympic-lifting',
    number: '07',
    title: 'Power & Olympic Lifts',
    category: 'Explosive',
    duration: '60 min',
    intensity: 'High',
    sessionsPerWeek: '3 days / wk',
    summary: 'Technical coaching for cleans, snatches, push jerks, and barbell velocity development.',
    description:
      'Develop crisp triple extension and fast turnover under the bar. Sessions run in focused small groups on dedicated bumper platforms with step-by-step progression complexes.',
    focusPoints: [
      'Hang clean and power snatch positional mastery',
      'Bar path consistency and explosive hip drive timing',
      'Overhead catch stability and mobility drills',
    ],
    equipment: 'Needle-bearing Olympic bars, bumper plates, oak platforms',
    image: CLUB_MEDIA.strengthDeadlift,
    imageAlt: 'Focused lifter gripping knurled steel Olympic barbell',
    imagePosition: 'object-top',
  },
  {
    id: 'personal-training',
    number: '08',
    title: '1-on-1 Coaching',
    category: 'Private',
    duration: '60 min',
    intensity: 'Custom',
    sessionsPerWeek: '2–5 days / wk',
    summary: 'Fully individualized programming, biomechanical screening, and dedicated coach accountability.',
    description:
      'Work directly with a senior Ironforge coach on a bespoke plan built around your training history, injury considerations, schedule, and performance timeline — with continuous weekly adjustments.',
    focusPoints: [
      'Full movement screening and baseline strength testing',
      'Dedicated coach tracking every set, tempo, and progression',
      'Flexible morning, midday, and evening slot reservations',
    ],
    equipment: 'Priority access to all strength, turf, and cable bays',
    image: CLUB_MEDIA.coachMale,
    imageAlt: 'Ironforge senior coach standing inside the dark strength studio',
    imagePosition: 'object-top',
  },
];

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experience: string;
  certification: string;
  bio: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
  monogramFallback: string;
  isActionFrame?: boolean;
}

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'arjun-mehta',
    name: 'Arjun Mehta',
    role: 'Head Strength Coach',
    specialty: 'Powerlifting & Barbell',
    experience: '9 Years Exp',
    certification: 'CSCS · IPF Level 2',
    bio: 'Former national-level powerlifter specializing in biomechanics, squat depth optimization, and long-term strength periodization.',
    image: CLUB_MEDIA.coachMale,
    imageAlt: 'Portrait of Head Strength Coach Arjun Mehta',
    imageClassName: 'object-top grayscale contrast-110',
    monogramFallback: 'AM',
  },
  {
    id: 'rhea-deshmukh',
    name: 'Rhea Deshmukh',
    role: 'Lead Hypertrophy Coach',
    specialty: 'Hypertrophy & Recomp',
    experience: '7 Years Exp',
    certification: 'ACE CPT · PN1',
    bio: 'Guides members through sustainable body recomposition using structured resistance training and practical daily nutrition habits.',
    image: CLUB_MEDIA.coachFemale,
    imageAlt: 'Portrait of Lead Hypertrophy Coach Rhea Deshmukh',
    imageClassName: 'object-top contrast-105',
    monogramFallback: 'RD',
  },
  {
    id: 'kabir-nair',
    name: 'Kabir Nair',
    role: 'Performance Specialist',
    specialty: 'Olympic Lifts & Power',
    experience: '8 Years Exp',
    certification: 'NSCA · USAW-L1',
    bio: 'Focuses on explosive barbell speed, athletic vertical power, and clean overhead mechanics for athletes and committed lifters.',
    image: CLUB_MEDIA.strengthDeadlift,
    imageAlt: 'Kabir Nair coaching heavy barbell lift floor session',
    imageClassName: 'object-center grayscale contrast-125 brightness-90',
    monogramFallback: 'KN',
    isActionFrame: true,
  },
  {
    id: 'maya-kapoor',
    name: 'Maya Kapoor',
    role: 'Conditioning Coach',
    specialty: 'Functional & Mobility',
    experience: '6 Years Exp',
    certification: 'FRCms · CrossFit L2',
    bio: 'Combines high-output turf conditioning with disciplined joint mobility routines so members train hard without nagging stiffness.',
    image: CLUB_MEDIA.conditioningTurf,
    imageAlt: 'Maya Kapoor conditioning turf bay setup',
    imageClassName: 'object-center grayscale contrast-115 brightness-90',
    monogramFallback: 'MK',
    isActionFrame: true,
  },
];

export type BillingCycle = 'monthly' | 'quarterly';

export interface MembershipTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: number;
  quarterlyMonthlyPrice: number;
  sampleLabel: string;
  popular?: boolean;
  ctaLabel: string;
  features: string[];
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    subtitle: 'Full independent access to the strength floor and free-weight zone.',
    monthlyPrice: 2499,
    quarterlyMonthlyPrice: 2199,
    sampleLabel: 'Sample Price',
    ctaLabel: 'Inquire for Basic',
    features: [
      'Unrestricted access (05:00 – 22:30)',
      'Power racks, platforms & dumbbell wall',
      'Functional turf & conditioning bay',
      'Locker & shower amenities',
      '1 introductory movement check',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    subtitle: 'Structured programming and coach-led group tracks for consistent progress.',
    monthlyPrice: 4299,
    quarterlyMonthlyPrice: 3799,
    sampleLabel: 'Sample Price',
    popular: true,
    ctaLabel: 'Join Pro Plan',
    features: [
      'Everything included in Basic',
      'Unlimited group training tracks (8 disciplines)',
      'Quarterly body composition & PR review',
      'Rotating 8-week strength & hypertrophy block',
      'Priority turf lane & rack booking window',
      'Monthly 1-on-1 form clinic session',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    subtitle: 'Dedicated private coaching paired with bespoke training and recovery support.',
    monthlyPrice: 7499,
    quarterlyMonthlyPrice: 6699,
    sampleLabel: 'Sample Price',
    ctaLabel: 'Apply for Elite',
    features: [
      'Everything included in Pro',
      '4 private 1-on-1 coaching sessions monthly',
      'Individualized training & recovery program',
      'Weekly WhatsApp coach check-ins & video review',
      'Reserved personal gear locker',
      'Guest pass allocation (2 passes / month)',
    ],
  },
];

export type GalleryCategory = 'All' | 'Strength' | 'Conditioning' | 'Facility' | 'Coaching';

export interface GalleryItem {
  id: string;
  indexLabel: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  image: string;
  imageAlt: string;
  filterClass: string;
  objectPosition: string;
  spanClass?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Strength',
  'Conditioning',
  'Facility',
  'Coaching',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-01',
    indexLabel: '01',
    title: 'Main Power Rack Hall',
    category: 'Facility',
    caption: 'Twelve matte black steel racks under crisp architectural overhead lighting.',
    image: CLUB_MEDIA.heroFloor,
    imageAlt: 'Wide shot of the matte black main power rack floor at night',
    filterClass: 'contrast-105',
    objectPosition: 'object-center',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'g-02',
    indexLabel: '02',
    title: 'Heavy Deadlift Setup',
    category: 'Strength',
    caption: 'Magnesium chalk and calibrated bumper plates under focused overhead spot.',
    image: CLUB_MEDIA.strengthDeadlift,
    imageAlt: 'Athlete gripping barbell before a deadlift with chalk dust',
    filterClass: 'contrast-110',
    objectPosition: 'object-center',
  },
  {
    id: 'g-03',
    indexLabel: '03',
    title: '25m Conditioning Turf',
    category: 'Conditioning',
    caption: 'Weighted prowler sleds, braided battle ropes, and kettlebell bays.',
    image: CLUB_MEDIA.conditioningTurf,
    imageAlt: 'Indoor turf lane with prowler sled and coiled battle ropes',
    filterClass: 'contrast-105',
    objectPosition: 'object-center',
  },
  {
    id: 'g-04',
    indexLabel: '04',
    title: 'Precision Dumbbell Wall',
    category: 'Facility',
    caption: 'Full commercial run of knurled dumbbells framed against poured concrete.',
    image: CLUB_MEDIA.freeWeights,
    imageAlt: 'Long rack of matte black dumbbells along dark concrete wall',
    filterClass: 'contrast-105',
    objectPosition: 'object-left',
  },
  {
    id: 'g-05',
    indexLabel: '05',
    title: 'Head Coach Portrait',
    category: 'Coaching',
    caption: 'Arjun Mehta overseeing evening barbell progressions and platform safety.',
    image: CLUB_MEDIA.coachMale,
    imageAlt: 'Black and white portrait of Coach Arjun Mehta in the gym',
    filterClass: 'grayscale contrast-115',
    objectPosition: 'object-top',
  },
  {
    id: 'g-06',
    indexLabel: '06',
    title: 'Night Floor Atmosphere',
    category: 'Facility',
    caption: 'Late-evening training calm inside the main free-weight corridor.',
    image: CLUB_MEDIA.heroFloor,
    imageAlt: 'Detail perspective of steel squat racks and dark concrete floor',
    filterClass: 'grayscale contrast-125 brightness-95',
    objectPosition: 'object-right',
  },
  {
    id: 'g-07',
    indexLabel: '07',
    title: 'Hypertrophy Coach Studio',
    category: 'Coaching',
    caption: 'Rhea Deshmukh leading structured strength and recomposition blocks.',
    image: CLUB_MEDIA.coachFemale,
    imageAlt: 'Editorial portrait of Coach Rhea Deshmukh inside the studio',
    filterClass: 'contrast-105',
    objectPosition: 'object-top',
  },
  {
    id: 'g-08',
    indexLabel: '08',
    title: 'Kettlebell & Rope Bay',
    category: 'Conditioning',
    caption: 'Ordered cast-iron kettlebells alongside the matte black pull-up rig.',
    image: CLUB_MEDIA.conditioningTurf,
    imageAlt: 'Close focus on kettlebell rack, ropes, and rig wall',
    filterClass: 'grayscale contrast-120',
    objectPosition: 'object-left',
  },
  {
    id: 'g-09',
    indexLabel: '09',
    title: 'Chalk & Knurl Focus',
    category: 'Strength',
    caption: 'Barbell setup tension on the deadlift deck during peak strength hours.',
    image: CLUB_MEDIA.strengthDeadlift,
    imageAlt: 'Monochrome close crop of barbell deadlift preparation',
    filterClass: 'grayscale contrast-130 brightness-95',
    objectPosition: 'object-bottom',
  },
  {
    id: 'g-10',
    indexLabel: '10',
    title: 'Steel Plates & Lighting',
    category: 'Strength',
    caption: 'Architectural grazing light highlighting machined steel dumbbell racks.',
    image: CLUB_MEDIA.freeWeights,
    imageAlt: 'Warm-lit detail of steel weight plates and dumbbell handles',
    filterClass: 'grayscale contrast-115',
    objectPosition: 'object-right',
    spanClass: 'md:col-span-2',
  },
];

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Competition-Grade Hardware',
    description:
      'Calibrated Olympic barbells, knurled steel grips, urethane bumper plates, and commercial cable stacks built to handle heavy daily volume.',
  },
  {
    number: '02',
    title: 'Focused Training Environment',
    description:
      'Matte black acoustics, directional lighting, and intentional floor layout that eliminate visual clutter so every set counts.',
  },
  {
    number: '03',
    title: 'Experienced Floor Coaches',
    description:
      'Qualified strength, Olympic lifting, and mobility coaches actively present on the floor to guide technique and smart progression.',
  },
  {
    number: '04',
    title: 'Extended Daily Hours',
    description:
      'Open 05:00 to 22:30 on weekdays so early risers and late professionals both get reliable, unhurried training windows.',
  },
  {
    number: '05',
    title: 'Structured Programming',
    description:
      'Eight clear disciplines with measurable 8-week progression cycles instead of random daily workouts with no direction.',
  },
  {
    number: '06',
    title: 'Direct WhatsApp Concierge',
    description:
      'Skip slow ticket queues or phone trees. Book trials, confirm current membership fees, or reserve coaching directly on WhatsApp.',
  },
];
