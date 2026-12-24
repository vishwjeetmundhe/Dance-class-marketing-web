export type ProgramCategory = 'All' | 'Dance' | 'Fitness' | 'Mind & Body';

export interface EditorialProgram {
  id: string;
  name: string;
  category: Exclude<ProgramCategory, 'All'>;
  subtitle: string;
  description: string;
  focus: string[];
  intensity: string;
  duration: string;
  image: string;
  imagePosition: string;
}

export interface StudioScheduleItem {
  day: string;
  morning: string;
  evening: string;
  highlight: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
  footnote?: string;
}

export interface CoachHighlight {
  id: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
}

export const STUDIO_INFO = {
  brand: 'STEP-N-RISE',
  subtitle: 'DANCE & FITNESS STUDIO',
  tagline: 'Movement as art. Elevation as lifestyle.',
  est: 'EST. 2024',
  leadInstructor: 'Yogesh Adsule',
  leadInstructorImage: './assets/aistudio/file_000000000b809211a60c629f38cca0d5_a37881ce.png',
  phoneDisplay: '9421240290',
  phoneHref: 'tel:+919421240290',
  whatsappNumber: '919421240290',
  location: 'Suway Nagar, Kolhapur',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Suway+Nagar+Kolhapur',
  socialHandle: 'Step-N-Rise',
  hours: [
    { label: 'Mon – Sat', time: '6:00 AM – 9:30 PM' },
    { label: 'Sunday', time: 'By Private Appointment' },
  ],
  heroImage: './src/assets/images/editorial_hero_dancer_1797927561752.jpg',
  studioImage: './src/assets/images/editorial_studio_space_1797927563999.jpg',
};

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  'All',
  'Dance',
  'Fitness',
  'Mind & Body',
];

export const EDITORIAL_PROGRAMS: EditorialProgram[] = [
  // Dance (7)
  {
    id: 'hip-hop',
    name: 'Hip-Hop',
    category: 'Dance',
    subtitle: 'Foundational grooves, isolations & street precision',
    description:
      'Sharp musicality, kinetic bounce, body isolations, and expressive street choreography cultivated for commanding floor presence.',
    focus: ['Groove architecture', 'Beat isolations', 'Footwork dynamics', 'Performance pieces'],
    intensity: 'Moderate – High',
    duration: '60 min',
    image: './src/assets/images/class_hiphop_1797848584242.jpg',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'contemporary',
    name: 'Contemporary',
    category: 'Dance',
    subtitle: 'Fluid extension, breath & architectural grace',
    description:
      'A refined balance of athletic strength and lyrical vulnerability—exploring floorwork, spirals, and emotional storytelling.',
    focus: ['Weight shifts & spirals', 'Floorwork transitions', 'Core suspension', 'Lyrical phrasing'],
    intensity: 'Moderate',
    duration: '60 min',
    image: './src/assets/images/class_contemporary_1797848585066.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'folk',
    name: 'Folk',
    category: 'Dance',
    subtitle: 'Cultural heritage reimagined with poise',
    description:
      'Grounded rhythmic footwork, celebratory storytelling, and synchronized ensemble formations honoring classical regional energy.',
    focus: ['Rhythmic footwork', 'Traditional grace', 'Ensemble alignment', 'Stage stamina'],
    intensity: 'Moderate',
    duration: '60 min',
    image: './src/assets/images/dance_folk_1797855097910.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'salsa',
    name: 'Salsa',
    category: 'Dance',
    subtitle: 'Latin timing, partner connection & poise',
    description:
      'Crisp footwork, effortless turns, subtle framing, and magnetic social rhythm designed for solo and partner dancers alike.',
    focus: ['On-beat footwork', 'Turn mechanics', 'Partner connection', 'Social elegance'],
    intensity: 'Moderate',
    duration: '60 min',
    image: './src/assets/images/dance_salsa_1797855099295.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'bollywood',
    name: 'Bollywood',
    category: 'Dance',
    subtitle: 'Expressive cinema flair & ensemble energy',
    description:
      'Commanding expression, crisp contemporary-Indian fusion choreography, and vibrant stagecraft built for effortless confidence.',
    focus: ['Facial expression', 'Modern-classic fusion', 'Formation polish', 'Performance presence'],
    intensity: 'Moderate – High',
    duration: '60 min',
    image: './src/assets/images/class_bollywood_1797848583050.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'tollywood',
    name: 'Tollywood',
    category: 'Dance',
    subtitle: 'High-impact beats & bold cinematic power',
    description:
      'Explosive South Indian choreography anchored by fast rhythmic footwork, sharp beat hits, and unmistakable stage attitude.',
    focus: ['Precision beat hits', 'Power footwork', 'Dynamic stamina', 'Cinematic presence'],
    intensity: 'High',
    duration: '60 min',
    image: './src/assets/images/dance_tollywood_1797855098249.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'feel-style',
    name: 'Feel Style',
    category: 'Dance',
    subtitle: 'Soulful, lyric-driven freestyle expression',
    description:
      'Slow the tempo, inhabit every pause, and shape movement directly from emotion, breath, and instinctive musical connection.',
    focus: ['Lyrical interpretation', 'Organic transitions', 'Breath-led motion', 'Personal signature'],
    intensity: 'Low – Moderate',
    duration: '60 min',
    image: './src/assets/images/class_freestyle_1797848584388.jpg',
    imagePosition: 'object-[50%_26%]',
  },
  // Fitness (5)
  {
    id: 'aerobics',
    name: 'Aerobics',
    category: 'Fitness',
    subtitle: 'Rhythmic conditioning & sustained vitality',
    description:
      'Structured music-led sequences crafted to elevate cardiovascular endurance, agility, and bright daily momentum.',
    focus: ['Sustained cardio', 'Beat-synced steps', 'Agility & balance', 'Full-body toning'],
    intensity: 'Moderate',
    duration: '50 min',
    image: './src/assets/images/fitness_aerobics_1797855100516.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'cardio',
    name: 'Cardio',
    category: 'Fitness',
    subtitle: 'Elevated heart-rate athletic conditioning',
    description:
      'Purposeful tempo blocks engineered to sharpen endurance, accelerate metabolism, and cultivate resilient stamina.',
    focus: ['Heart-rate zones', 'Athletic drills', 'Endurance blocks', 'Guided pacing'],
    intensity: 'High',
    duration: '50 min',
    image: './src/assets/images/fitness_cardio_1797855099644.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'tabata',
    name: 'Tabata',
    category: 'Fitness',
    subtitle: 'Precision high-intensity interval training',
    description:
      'Disciplined work-to-recovery sprints designed for peak caloric output, crisp muscular definition, and focused grit.',
    focus: ['Timed HIIT rounds', 'Explosive power', 'Core resilience', 'Rapid conditioning'],
    intensity: 'Very High',
    duration: '45 min',
    image: './src/assets/images/fitness_tabata_1797855101105.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'zumba',
    name: 'Zumba',
    category: 'Fitness',
    subtitle: 'Joyful global rhythms in continuous motion',
    description:
      'Effortless dance-cardio sets turning uplifting Latin and world playlists into an invigorating full-body celebration.',
    focus: ['Easy choreography', 'Endurance grooves', 'Stress release', 'Community energy'],
    intensity: 'Moderate – High',
    duration: '55 min',
    image: './src/assets/images/class_dance_fitness_1797848584386.jpg',
    imagePosition: 'object-[50%_24%]',
  },
  {
    id: 'boxing-stretching',
    name: 'Boxing & Stretching',
    category: 'Fitness',
    subtitle: 'Sharp athletic power paired with deep release',
    description:
      'Crisp footwork and punch combinations seamlessly balanced by guided full-body mobility and restorative recovery.',
    focus: ['Strike mechanics', 'Footwork agility', 'Joint mobility', 'Deep cooldown'],
    intensity: 'High',
    duration: '60 min',
    image: './src/assets/images/fitness_boxing_stretching_1797855128902.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  // Mind & Body (4)
  {
    id: 'pilates',
    name: 'Pilates',
    category: 'Mind & Body',
    subtitle: 'Sculpted core alignment & controlled length',
    description:
      'Precision postural conditioning strengthening deep stabilizers, lengthening musculature, and refining movement economy.',
    focus: ['Core integrity', 'Spinal articulation', 'Balanced strength', 'Graceful posture'],
    intensity: 'Low – Moderate',
    duration: '55 min',
    image: './src/assets/images/editorial_pilates_1797927563162.jpg',
    imagePosition: 'object-[50%_35%]',
  },
  {
    id: 'yoga',
    name: 'Yoga',
    category: 'Mind & Body',
    subtitle: 'Steady alignment, breathwork & quiet strength',
    description:
      'Thoughtfully paced flows harmonizing mobility, mindful breath control, skeletal posture, and calm mental presence.',
    focus: ['Postural precision', 'Mobility & balance', 'Pranayama breath', 'Calm clarity'],
    intensity: 'Low – Moderate',
    duration: '60 min',
    image: './src/assets/images/fitness_yoga_1797855130326.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'aerial-yoga',
    name: 'Aerial Yoga',
    category: 'Mind & Body',
    subtitle: 'Suspended silk decompression & poised flight',
    description:
      'Hammock-supported inversions and graceful aerial sequences that decompress the spine while cultivating effortless strength.',
    focus: ['Silk balance', 'Spinal relief', 'Upper-body poise', 'Deep stretches'],
    intensity: 'Moderate',
    duration: '60 min',
    image: './src/assets/images/fitness_aerial_yoga_1797855129650.jpg',
    imagePosition: 'object-[50%_35%]',
  },
  {
    id: 'meditation',
    name: 'Meditation',
    category: 'Mind & Body',
    subtitle: 'Guided stillness & nervous-system renewal',
    description:
      'Restorative mindfulness practices designed to quiet mental noise, deepen respiration, and anchor sustained daily calm.',
    focus: ['Breath awareness', 'Guided stillness', 'Stress recovery', 'Focused clarity'],
    intensity: 'Restorative',
    duration: '40 min',
    image: './src/assets/images/fitness_meditation_1797855130793.jpg',
    imagePosition: 'object-[50%_26%]',
  },
];

export const WEEKLY_SCHEDULE: StudioScheduleItem[] = [
  {
    day: 'Monday',
    morning: 'Yoga · Pilates · Cardio',
    evening: 'Hip-Hop · Bollywood · Zumba',
    highlight: 'Foundation & Rhythm',
  },
  {
    day: 'Tuesday',
    morning: 'Aerial Yoga · Aerobics',
    evening: 'Contemporary · Tabata',
    highlight: 'Fluidity & Conditioning',
  },
  {
    day: 'Wednesday',
    morning: 'Meditation · Pilates',
    evening: 'Salsa · Boxing & Stretching',
    highlight: 'Poise & Power',
  },
  {
    day: 'Thursday',
    morning: 'Zumba · Cardio',
    evening: 'Tollywood · Folk · Feel Style',
    highlight: 'Cinema & Expression',
  },
  {
    day: 'Friday',
    morning: 'Yoga · Aerial Yoga',
    evening: 'Hip-Hop · Contemporary',
    highlight: 'Technique & Flow',
  },
  {
    day: 'Saturday',
    morning: 'Pilates · Boxing & Stretching',
    evening: 'Open Showcase · Group Session',
    highlight: 'Community & Stage',
  },
];

export const COACH_HIGHLIGHTS: CoachHighlight[] = [
  {
    id: 'coach-direction',
    name: 'Choreography Direction',
    role: 'Dance Faculty',
    discipline: 'Hip-Hop · Contemporary · Bollywood · Salsa',
    bio: 'Curated movement progressions emphasizing clean lines, rhythm precision, and effortless confidence across every style.',
  },
  {
    id: 'coach-conditioning',
    name: 'Athletic Conditioning',
    role: 'Fitness Faculty',
    discipline: 'Cardio · Tabata · Aerobics · Boxing',
    bio: 'Science-paced endurance and metabolic training tailored to elevate stamina, tone, and joyful consistency.',
  },
  {
    id: 'coach-sanctuary',
    name: 'Mind & Mobility',
    role: 'Wellness Faculty',
    discipline: 'Pilates · Yoga · Aerial Yoga · Meditation',
    bio: 'Quiet, restorative sessions focused on spinal decompression, posture integrity, breath mastery, and calm recovery.',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'rise-drop-in',
    name: 'Rise Drop-In',
    price: '₹499',
    period: '/ session',
    tagline: 'Experience a single studio or live online class before committing.',
    features: [
      'Any 1 Dance, Fitness, or Mind & Body class',
      'Full access to boutique studio facilities',
      'Guided welcome orientation with faculty',
      'Redeemable toward monthly upgrade',
    ],
    cta: 'Book a Trial',
  },
  {
    id: 'arena-pass',
    name: 'Arena Pass',
    badge: 'Most Popular',
    price: '₹1,499',
    period: '/ month',
    tagline: 'Our signature all-access pass across live online & studio rhythm.',
    features: [
      'Unlimited online Dance classes (₹1,499/mo)',
      'Option for Online Fitness track (₹1,299/mo)',
      'All 16+ curated movement disciplines',
      'Weekly live feedback from Yogesh Adsule',
      'Priority booking for special workshops',
    ],
    cta: 'Join Arena Pass',
    featured: true,
    footnote: 'Flexible monthly renewal · No lock-in',
  },
  {
    id: 'elite-residency',
    name: 'Elite Residency',
    price: '₹4,999',
    period: '/ month',
    tagline: 'Bespoke 1-on-1 private coaching with full studio & online residency.',
    features: [
      'Dedicated 1-on-1 private coaching sessions',
      'Custom choreography or fitness roadmap',
      'Personalized nutrition & recovery guidance',
      'Unlimited studio & live online access',
      'Priority Sunday private studio slot',
    ],
    cta: 'Apply for Residency',
  },
];
