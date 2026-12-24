/**
 * STEP-N-RISE STUDIO — Centralized Editable Configuration
 * Update phone number, address, schedule timings, instructor details,
 * social links, class info, and media paths right here.
 */

export interface DanceClass {
  id: string;
  number: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  focusAreas: string[];
  levelNote: string;
  image: string;
  imagePosition: string;
}

export interface ProgramItem {
  id: string;
  name: string;
  note: string;
  description: string;
  focusAreas: string[];
  levelNote: string;
  image: string;
  imagePosition: string;
}

export type GalleryCategory =
  | 'All'
  | 'Dance Practice'
  | 'Student Performances'
  | 'Dance Competitions'
  | 'Events'
  | 'Behind the Scenes';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  mediaType: 'image' | 'video';
  src: string;
  poster?: string;
  aspectClass: string;
  objectPosition?: string;
  editable?: boolean;
}

export const ACADEMY_CONFIG = {
  brandName: 'STEP-N-RISE',
  fullTitle: 'STEP-N-RISE STUDIO',
  tagline: 'DANCE • FITNESS • FUN • CONFIDENCE',
  instructorName: 'Yogesh Adsule',
  instructorRole: 'Dance & Fitness Instructor · Choreographer',

  // Contact details — editable anytime
  phoneDisplay: '9421240290',
  phoneHref: 'tel:+919421240290',
  whatsappNumber: '919421240290',
  whatsappDefaultMessage:
    'Hello Yogesh! I would like to enquire about dance and fitness classes at STEP-N-RISE STUDIO.',

  // Editable placeholders — replace with studio street address and Google Maps URL
  locationDisplay: 'Suway Nagar, Kolhapur',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Suway+Nagar+Kolhapur',

  socialId: 'Step-N-Rise',
  socialLinks: [
    { label: 'Instagram', href: '', placeholderHandle: 'Step-N-Rise' },
    { label: 'Facebook', href: '', placeholderHandle: 'Step-N-Rise' },
    { label: 'YouTube', href: '', placeholderHandle: 'Step-N-Rise' },
  ],

  hero: {
    imageSrc: './src/assets/images/class_contemporary_1797848585066.jpg',
    imageAlt: 'Contemporary dancer illuminated by purple stage spotlights at STEP-N-RISE STUDIO',
    headline: 'STEP-N-RISE STUDIO',
    subtitle: 'DANCE • FITNESS • FUN • CONFIDENCE',
    primaryCta: 'EXPLORE CLASSES',
    secondaryCta: 'JOIN OUR ACADEMY',
  },

  intro: {
    heading: 'WELCOME TO STEP-N-RISE',
    description:
      'A place where passion meets movement. Discover your rhythm, build strength, and grow confidence through dance and fitness.',
    details:
      'Every session balances musicality, structured guidance, and a welcoming studio atmosphere across Dance styles from Hip-hop to Folk & Salsa, and Fitness sessions from Zumba & Tabata to Aerial Yoga & Meditation.',
    image: './src/assets/images/class_freestyle_1797848584388.jpg',
    imageAlt: 'Dancer expressing fluid freestyle choreography inside STEP-N-RISE studio',
  },

  instructor: {
    name: 'YOGESH ADSULE',
    role: 'Dance & Fitness Instructor · Choreographer',
    image: './assets/aistudio/yogesh_adsule_poster.jpg',
    imageAlt: 'Yogesh Adsule — STEP-N-RISE STUDIO instructor',
    bio: [
      'Yogesh Adsule trains students across a full range of Dance styles—Hip-hop, Contemporary, Folk, Salsa, Bollywood, Tollywood, and Feel Style—focused on rhythm, expression, and confident movement.',
      'He also leads complete Fitness and mind-body sessions including Aerobics, Cardio, Tabata, Zumba, Piloxing, Yoga, Aerial Yoga, Meditation, Boxing, and Stretching.',
    ],
    highlights: [
      '7 Dance Styles',
      '10 Fitness Programs',
      'Yoga & Aerial Yoga',
      'Meditation & Conditioning',
    ],
  },

  joinPromo: {
    heading: 'YOUR DANCE JOURNEY STARTS HERE!',
    subtitle: 'No experience needed. Just bring your passion and energy.',
    image: './src/assets/images/join_journey_banner_1797862348567.jpg',
    imageAlt: 'Welcoming group dance class moving together at STEP-N-RISE STUDIO',
  },
};

export const DANCE_CLASSES: DanceClass[] = [
  {
    id: 'hip-hop',
    number: '01',
    name: 'Hip-Hop',
    shortDescription:
      'Sharp isolations, foundational grooves, bounce, and musicality built for authentic street-style presence.',
    fullDescription:
      'Build strong groove control, rhythm, footwork, and stage attitude through structured Hip-Hop choreography designed for both beginners and developing dancers.',
    focusAreas: [
      'Foundational grooves & bounce',
      'Musicality & beat timing',
      'Body isolations',
      'High-energy routines',
    ],
    levelNote: 'Open to beginners and growing dancers',
    image: './src/assets/images/class_hiphop_1797848584242.jpg',
    imagePosition: 'object-[50%_26%]',
  },
  {
    id: 'bollywood',
    number: '02',
    name: 'Bollywood',
    shortDescription:
      'Expressive storytelling, infectious rhythm, and bold stage choreography blending classic flair with modern energy.',
    fullDescription:
      'Experience the vibrancy of Bollywood dance with expressive performance styling, crisp choreography, and energetic group formations crafted for both joy and stage showcases.',
    focusAreas: [
      'Expression & stage presence',
      'Classic-to-modern fusions',
      'Group sync & formations',
      'Performance combos',
    ],
    levelNote: 'Beginner-friendly · All rhythm levels',
    image: './src/assets/images/class_bollywood_1797848583050.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'freestyle',
    number: '03',
    name: 'Freestyle',
    shortDescription:
      'Break beyond fixed routines. Explore spontaneous movement, smooth transitions, and your own personal flow.',
    fullDescription:
      'Learn how to listen closely to music and respond naturally in the moment. Freestyle sessions unlock creative freedom, clean transitions, and individualized movement confidence.',
    focusAreas: [
      'Improvisation & flow',
      'Dynamic transitions',
      'Musical interpretation',
      'Confidence in the cypher',
    ],
    levelNote: 'Adaptable to your personal pace',
    image: './src/assets/images/class_freestyle_1797848584388.jpg',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'contemporary',
    number: '04',
    name: 'Contemporary',
    shortDescription:
      'Fluid transitions, floorwork, emotional expression, and breath-led control for graceful visual storytelling.',
    fullDescription:
      'Explore the balance between strength and fluidity. Contemporary training focuses on posture, smooth weight shifts, controlled extensions, and expressive storytelling.',
    focusAreas: [
      'Fluid motion & flow',
      'Core strength & balance',
      'Emotional storytelling',
      'Floorwork basics',
    ],
    levelNote: 'Guided step-by-step progressions',
    image: './src/assets/images/class_contemporary_1797848585066.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'dance-fitness',
    number: '05',
    name: 'Dance Fitness',
    shortDescription:
      'High-energy cardio choreography that builds stamina, coordination, and joy without feeling like a chore.',
    fullDescription:
      'Swap repetitive workouts for upbeat, rhythm-driven movement sessions. Dance Fitness blends accessible dance steps with continuous cardio flow for stamina and mood.',
    focusAreas: [
      'Full-body cardio flow',
      'Stamina & coordination',
      'Stress-relieving music sets',
      'No prior dance needed',
    ],
    levelNote: 'Welcome for all fitness levels',
    image: './src/assets/images/class_dance_fitness_1797848584386.jpg',
    imagePosition: 'object-[50%_25%]',
  },
  {
    id: 'kids-dance',
    number: '06',
    name: 'Kids Dance',
    shortDescription:
      'Playful, structured classes designed to nurture rhythm, coordination, teamwork, and confidence in young dancers.',
    fullDescription:
      'A supportive and encouraging environment where children develop rhythm, coordination, listening skills, stage confidence, and genuine joy in moving to music.',
    focusAreas: [
      'Rhythm & coordination',
      'Creative movement games',
      'Teamwork & listening',
      'Stage confidence',
    ],
    levelNote: 'Fun, encouraging environment for kids',
    image: './src/assets/images/class_kids_dance_1797848586279.jpg',
    imagePosition: 'object-[50%_20%]',
  },
];

export const DANCE_PROGRAMS: ProgramItem[] = [
  {
    id: 'prog-hip-hop',
    name: 'Hip-hop',
    note: 'Grooves, isolations & street rhythm',
    description:
      'Foundational street grooves, sharp isolations, musical bounce, and confident choreography for every beat.',
    focusAreas: [
      'Foundational grooves & bounce',
      'Musicality & beat timing',
      'Body isolations',
      'High-energy routines',
    ],
    levelNote: 'Open to beginners & regular dancers',
    image: './src/assets/images/class_hiphop_1797848584242.jpg',
    imagePosition: 'object-[50%_26%]',
  },
  {
    id: 'prog-contemporary',
    name: 'Contemporary',
    note: 'Fluid transitions & expressive flow',
    description:
      'Graceful strength, breath-led movement, clean floorwork, and emotional storytelling across modern music.',
    focusAreas: [
      'Fluid motion & extensions',
      'Core strength & balance',
      'Floorwork technique',
      'Expressive storytelling',
    ],
    levelNote: 'Guided step-by-step progressions',
    image: './src/assets/images/class_contemporary_1797848585066.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'prog-folk',
    name: 'Folk',
    note: 'Traditional energy & cultural footwork',
    description:
      'Celebratory cultural rhythms, vibrant group formations, and grounded traditional steps taught with modern clarity.',
    focusAreas: [
      'Authentic folk footwork',
      'Rhythmic grace & stamina',
      'Group formations & sync',
      'Festival stage energy',
    ],
    levelNote: 'Welcoming for all age groups',
    image: './src/assets/images/dance_folk_1797855097910.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'prog-salsa',
    name: 'Salsa',
    note: 'Partner rhythm, spins & musical timing',
    description:
      'Crisp footwork, smooth turns, confident posture, and infectious Latin rhythm designed for social flow and joy.',
    focusAreas: [
      'Basic steps & timing',
      'Clean turns & spins',
      'Partner leading & following',
      'Musical poise & confidence',
    ],
    levelNote: 'Solo & partner friendly',
    image: './src/assets/images/dance_salsa_1797855099295.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'prog-bollywood',
    name: 'Bollywood',
    note: 'High-energy expression & stage flair',
    description:
      'Bold stage presence, expressive storytelling, and crowd-favorite choreography blending classic charm with fresh beats.',
    focusAreas: [
      'Expression & stage presence',
      'Classic-to-modern fusions',
      'Group sync & formations',
      'Performance combos',
    ],
    levelNote: 'Beginner-friendly · All rhythm levels',
    image: './src/assets/images/class_bollywood_1797848583050.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'prog-tollywood',
    name: 'Tollywood',
    note: 'Dynamic mass beats & bold choreography',
    description:
      'Power-packed South Indian cinematic grooves, explosive footwork, and unforgettable stage energy built for impact.',
    focusAreas: [
      'High-speed mass footwork',
      'Explosive stage attitude',
      'Beat-hit precision',
      'Dynamic group choreography',
    ],
    levelNote: 'Pure energy · All levels welcome',
    image: './src/assets/images/dance_tollywood_1797855098249.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'prog-feel-style',
    name: 'Feel Style',
    note: 'Emotion-driven, soulful freestyle flow',
    description:
      'Slow down, connect deeply to lyrics, and move with honest expression, natural control, and personal musicality.',
    focusAreas: [
      'Lyrical musicality',
      'Emotional connection',
      'Smooth organic transitions',
      'Personal movement freedom',
    ],
    levelNote: 'Adaptable to your personal pace',
    image: './src/assets/images/class_freestyle_1797848584388.jpg',
    imagePosition: 'object-[50%_28%]',
  },
];

export const FITNESS_PROGRAMS: ProgramItem[] = [
  {
    id: 'fit-aerobics',
    name: 'Aerobics',
    note: 'Rhythmic full-body stamina',
    description:
      'Upbeat music-guided conditioning designed to boost endurance, coordination, and daily energy levels.',
    focusAreas: [
      'Full-body stamina flow',
      'Beat-synced step routines',
      'Coordination & agility',
      'Mood-boosting energy',
    ],
    levelNote: 'Suitable for all fitness levels',
    image: './src/assets/images/fitness_aerobics_1797855100516.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'fit-cardio',
    name: 'Cardio',
    note: 'Endurance & calorie burn',
    description:
      'Structured high-tempo movement sessions engineered to elevate heart rate and build lasting cardiovascular strength.',
    focusAreas: [
      'Heart-rate conditioning',
      'Athletic endurance drills',
      'Sustained fat-burning pace',
      'Progressive intensity',
    ],
    levelNote: 'Scalable from beginner to intense',
    image: './src/assets/images/fitness_cardio_1797855099644.jpg',
    imagePosition: 'object-[50%_22%]',
  },
  {
    id: 'fit-tabata',
    name: 'Tabata',
    note: 'High-intensity intervals',
    description:
      'Focused work-and-recovery interval rounds that sharpen athleticism, tone muscle, and maximize every minute.',
    focusAreas: [
      'Timed HIIT work rounds',
      'Explosive strength & speed',
      'Core endurance focus',
      'Efficient calorie burn',
    ],
    levelNote: 'High-energy guided intervals',
    image: './src/assets/images/fitness_tabata_1797855101105.jpg',
    imagePosition: 'object-[50%_20%]',
  },
  {
    id: 'fit-zumba',
    name: 'Zumba',
    note: 'Dance-cardio fitness party',
    description:
      'Infectious global rhythms turned into effortless, high-energy cardio sessions welcoming every fitness level.',
    focusAreas: [
      'Easy-to-follow dance cardio',
      'Full-body toning grooves',
      'Stress-relieving playlists',
      'Zero dance background needed',
    ],
    levelNote: 'Fun, upbeat & beginner-friendly',
    image: './src/assets/images/class_dance_fitness_1797848584386.jpg',
    imagePosition: 'object-[50%_25%]',
  },
  {
    id: 'fit-piloxing',
    name: 'Piloxing',
    note: 'Pilates, boxing & dance',
    description:
      'A sleek athletic fusion combining core stability, crisp shadow-boxing speed, and expressive dance flow.',
    focusAreas: [
      'Standing Pilates control',
      'Crisp boxing combos',
      'Balance & core tone',
      'Dynamic cardio blend',
    ],
    levelNote: 'Empowering full-body fusion',
    image: './src/assets/images/fitness_piloxing_1797855129656.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'fit-yoga',
    name: 'Yoga',
    note: 'Strength, posture & breath',
    description:
      'Balanced sequences focused on joint mobility, steady core strength, mindful posture, and calm controlled breathing.',
    focusAreas: [
      'Alignment & posture work',
      'Flexibility & joint health',
      'Mindful breath control',
      'Stress release & calm',
    ],
    levelNote: 'Supportive guided practice',
    image: './src/assets/images/fitness_yoga_1797855130326.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'fit-aerial-yoga',
    name: 'Aerial Yoga',
    note: 'Suspended core & flexibility',
    description:
      'Silk-supported poses that decompress the spine, build graceful upper-body control, and expand range of motion.',
    focusAreas: [
      'Hammock-supported balance',
      'Spinal decompression',
      'Core & upper-body control',
      'Deep assisted stretches',
    ],
    levelNote: 'Safe, step-by-step aerial guidance',
    image: './src/assets/images/fitness_aerial_yoga_1797855129650.jpg',
    imagePosition: 'object-[50%_35%]',
  },
  {
    id: 'fit-meditation',
    name: 'Meditation',
    note: 'Calm focus & stress relief',
    description:
      'Guided mindfulness and deep relaxation sessions to quiet mental noise, steady breathing, and restore balance.',
    focusAreas: [
      'Guided breath awareness',
      'Mental clarity & focus',
      'Deep relaxation methods',
      'Emotional balance',
    ],
    levelNote: 'Peaceful sessions for everyone',
    image: './src/assets/images/fitness_meditation_1797855130793.jpg',
    imagePosition: 'object-[50%_26%]',
  },
  {
    id: 'fit-boxing',
    name: 'Boxing',
    note: 'Power strikes & reflex conditioning',
    description:
      'High-energy boxing-inspired cardio strikes, sharp footwork, and combination drills designed to build power, agility, and stamina.',
    focusAreas: [
      'Punch combinations & form',
      'Footwork & agility drills',
      'Power & reflex conditioning',
      'Full-body cardio burn',
    ],
    levelNote: 'Dynamic guided boxing workouts',
    image: './src/assets/images/fitness_boxing_stretching_1797855128902.jpg',
    imagePosition: 'object-[50%_18%]',
  },
  {
    id: 'fit-stretching',
    name: 'Stretching',
    note: 'Deep flexibility & recovery flow',
    description:
      'Guided full-body mobility and deep stretching sessions that release muscle tension, improve posture, and expand range of motion.',
    focusAreas: [
      'Full-body flexibility flow',
      'Joint & spine mobility',
      'Muscle recovery & release',
      'Posture & breath alignment',
    ],
    levelNote: 'Gentle & restorative for all levels',
    image: './src/assets/images/fitness_stretching_1797938238985.jpg',
    imagePosition: 'object-[50%_38%]',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Dance Practice',
  'Student Performances',
  'Dance Competitions',
  'Events',
  'Behind the Scenes',
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'tollywood-stage',
    title: 'Tollywood Stage Performance',
    caption: 'Dynamic mass choreography and synchronized stage lighting.',
    category: 'Student Performances',
    mediaType: 'image',
    src: './src/assets/images/dance_tollywood_1797855098249.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'hip-hop-practice',
    title: 'Hip-Hop Groove Practice',
    caption: 'Focusing on sharp isolations, freeze control, and rhythm timing.',
    category: 'Dance Practice',
    mediaType: 'image',
    src: './src/assets/images/class_hiphop_1797848584242.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_26%]',
  },
  {
    id: 'bollywood-event',
    title: 'Bollywood Stage Showcase',
    caption: 'Expressive group choreography and stage lighting.',
    category: 'Events',
    mediaType: 'image',
    src: './src/assets/images/class_bollywood_1797848583050.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'contemporary-comp',
    title: 'Contemporary Performance',
    caption: 'Controlled extension and expressive presence on stage.',
    category: 'Dance Competitions',
    mediaType: 'image',
    src: './src/assets/images/class_contemporary_1797848585066.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'fitness-session',
    title: 'Dance Fitness Energy',
    caption: 'High-energy cardio choreography inside the studio.',
    category: 'Behind the Scenes',
    mediaType: 'image',
    src: './src/assets/images/class_dance_fitness_1797848584386.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'kids-practice',
    title: 'Kids Dance Session',
    caption: 'Building rhythm, coordination, and joy together.',
    category: 'Dance Practice',
    mediaType: 'image',
    src: './src/assets/images/class_kids_dance_1797848586279.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'salsa-event',
    title: 'Salsa Social Showcase',
    caption: 'Partner rhythm, smooth spins, and expressive stage presence.',
    category: 'Events',
    mediaType: 'image',
    src: './src/assets/images/dance_salsa_1797855099295.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'aerial-yoga-bts',
    title: 'Aerial Yoga Session',
    caption: 'Silk-supported core strength and deep flexibility training.',
    category: 'Behind the Scenes',
    mediaType: 'image',
    src: './src/assets/images/fitness_aerial_yoga_1797855129650.jpg',
    aspectClass: 'aspect-[4/3]',
    objectPosition: 'object-[50%_35%]',
  },
];
