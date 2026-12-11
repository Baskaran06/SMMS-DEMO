export interface Topper {
  name: string;
  score: string;
  outOf: number;
  rank?: number;
  regNo?: string;
  subjects?: { subject: string; mark: string }[];
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Labs' | 'Campus' | 'Support';
  description: string;
  image: string;
  alt: string;
}

export interface LabDetail {
  id: string;
  title: string;
  image: string;
  alt: string;
  focus: string;
  equipment: string[];
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: 'Campus' | 'Events' | 'Achievements' | 'Sports' | 'Activities';
  width: number;
  height: number;
  alt: string;
}

export const SCHOOL_INFO = {
  name: 'Shri Maruthi Matriculation Higher Secondary School',
  shortName: 'Shri Maruthi',
  tagline: 'Knowledge is Power',
  foundedYear: 1990,
  founder: 'Mr. V. Jayaraman',
  board: 'Tamil Nadu Matriculation / State Board (Co-Educational, English & Tamil Medium)',
  address: 'V. Madepalli X-Road, Krishnagiri',
  shortAddress: 'V. Madepalli X-Road, Krishnagiri',
  phones: ['9791271034', '9751708708'],
  primaryPhones: ['9791271034', '9751708708'],
  emails: ['admission@shrimaruthischool.com', 'info@shrimaruthischool.com'],
  logo: '/assets/brand/logo.png',
  crestLogo: '/assets/brand/logo-footer.png',
  qrCode: '/assets/brand/qr-code.png',
  youtubeUrl: 'https://www.youtube.com/watch?v=Xga4ywPl-38',
  youtubeChannel: 'https://www.youtube.com/@shrimaruthimatrichrsecscho8891',
  facebookUrl: 'https://www.facebook.com/shrimaruthischool/',
  zohoAdmissionForm:
    'https://forms.zohopublic.in/shreemaruthiglobalacademygm1/form/AdmissionForm/formperma/dix5xFh_YUdS4oz1MnGSzQKryu638PbNVME7EFwsBdE',
  zohoCareerForm:
    'https://forms.zohopublic.in/shreemaruthiglobalacademygm1/form/CareerForm/formperma/3x3Kuon3OfYszwUz1WMSaNUPSkJ9lHiv8Rv_tsaRYCk',
  zohoContactForm:
    'https://forms.zohopublic.in/shreemaruthiglobalacademygm1/form/ContactForm/formperma/s2JOdWkfqaC9E8hZ6nGgU4S1LfKA3ax30AmO_7U_ZeM',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d15571.613191990957!2d78.1856518!3d12.6543449!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3badceb8b7f8bced%3A0xff05439077046949!2sShri%20Maruthi%20Matriculation%20Higher%20Secondary%20School!5e0!3m2!1sen!2sin!4v1680749045391!5m2!1sen!2sin',
  images: {
    heroCampus: '/assets/images/campus/school-working-hours.jpg',
    heroFleet: '/assets/images/gallery/DSC_7462.JPG',
    gateFacade: '/assets/images/campus/about-school.jpg',
    entranceWide: '/assets/images/gallery/SBD_2020.JPG',
    assemblyWide: '/assets/images/gallery/DSC_7471.JPG',
    leadershipOffice: '/assets/images/campus/about-01.png',
    busFleet: '/assets/images/gallery/DSC_7703.JPG',
    kalamFormation: '/assets/images/activities/01.jpg',
    objectivesPhoto: '/assets/images/classrooms/our-objectives.jpg',
  },
  aboutParagraphs: [
    'Since its inception by Mr. V. Jayaraman in 1990, Shri Maruthi Matriculation Higher Secondary School has been making strides in school education in Krishnagiri district—producing responsible and promising citizens who have proved the school’s worth and their mettle across multifarious fields.',
    'Shri Maruthi Matriculation has always been a source of progress, nurturing and developing students of great calibre and high quality for society. Every passing year adds lasting footprints to the school’s history, telling volumes about the batches of ambitious minds it has fostered.',
    'Led by able academicians and competent administrators with the best interests of students at heart, the institution continues to provide quality education to the communities around Krishnagiri District at an affordable cost.',
  ],
  motto: {
    headline: 'Knowledge is Power',
    lines: [
      'Our motto is to equip our children to develop academically and socially to succeed in school and beyond.',
      'Acquiring marks is not our only motto, but also acquiring knowledge and wisdom.',
    ],
  },
  vision:
    'To provide the best education possible at an affordable cost and to provide great and responsible citizens to our society.',
  mission:
    'To inculcate values and to provide avenues for multi-skill development, bringing out the talents of Shri Maruthians to step confidently into their future.',
  correspondent: {
    name: 'V. Jayaraman',
    credentials: 'B.Sc., B.Ed., PGDEMA',
    role: 'Correspondent',
    image: '/assets/images/campus/correspondent.jpg',
    paragraphs: [
      'Greetings to all. Education is an on-going process carried out throughout a child’s lifetime. This exciting time in your child’s life is to be cherished. I strongly believe that one’s home is the first school—home provides that learning environment, and at Shri Maruthi we believe we are an extension of all our students’ homes.',
      'Our junior and middle school environments are designed to help students think, express themselves, and transform creative ideas into action. In our high school environment, students’ intellect is constantly nurtured by experienced faculty to prepare them for public and common examinations.',
      'We believe the education we provide should transcend examinations, encouraging children to explore and develop their abilities to shine in the future. Academics combined with co-curricular activities to bring out each child’s best is our core commitment.',
    ],
  },
  principal: {
    name: 'M. S. Thanuja',
    credentials: 'M.A., B.Ed., M.Phil.',
    role: 'Principal',
    image: '/assets/images/campus/principal.jpg',
    paragraphs: [
      'Teaching is considered the noblest of all professions. I believe that a sound education paves the way for a greater and better future when teachers take up the responsibility of shaping a child’s life.',
      'To be a good teacher, one needs to understand the needs of every student—shifting thoughtfully between mentor, tutor, philosopher, and parent. At Shri Maruthi, apart from academics and sports, learning happens through assemblies, group sessions, co-curricular activities, trips, and awareness programmes that broaden thinking and perspective.',
      'I firmly believe that “Alone we can do little, together we can do much.” Involving our teaching fraternity, parent community, management, and support staff, we nurture forgiveness, empathy, values, and culture so every seed grows into a responsible citizen.',
    ],
  },
};

export const OBJECTIVES = [
  'Punctuality, self-discipline, and daily routine.',
  'A genuine curiosity and desire to learn new things.',
  'Strong ability to communicate clearly and confidently.',
  'Positive thinking and resilient mindset.',
  'Written and spoken English with distinction.',
  'Learning actively through hands-on activities.',
  'Mastering both practical application and theoretical foundations.',
  'Gaining extensive preparation for competitive exams and abacus.',
  'Fostering healthy competition in academics, yoga, dance, and sports.',
  'Using karate training to build confidence and awareness of self-protection.',
];

export const ACADEMIC_GUIDELINES = [
  'Ensure hands are clean and neat before opening and writing in notebooks.',
  'Sit in the correct posture and write legibly at all times.',
  'Avoid overwriting and scribbling; correction pens must not be used.',
  'Begin every new chapter, lesson, exercise, or topic on a fresh page—never in the middle of a page.',
  'Record the date cleanly in the margin for all written work of the day.',
  'Write each chapter, lesson, or unit heading clearly in block / capital letters.',
  'Number every lesson properly in sequence.',
  'Use only sharpened pencils for diagrams, figures, and sketches.',
  'Write question numbers strictly inside the left margin.',
  'Draw neat margins on unruled notebooks.',
  'Use a foot-ruler (scale) with pencil to draw finishing lines after each answer—avoid free-hand lines.',
  'Do not scribble or mark on the sides or edges of notebooks.',
  'Use a bookmark when submitting notebooks for teacher correction.',
];

export const CURRICULUM_LEVELS = [
  {
    level: 'Pre-Primary Level',
    grades: 'Pre-K.G. to U.K.G.',
    description:
      'A joyful Playway foundation featuring singing, dancing, drawing, colouring, pasting, story retelling, and interactive recognition of colours, shapes, objects, and everyday concepts.',
    subjects: ['Playway Learning', 'Storytelling & Rhymes', 'Art, Colouring & Craft', 'Shape & Object Recognition'],
  },
  {
    level: 'Primary Level',
    grades: 'Standards I to V',
    description:
      'Strong bilingual literacy, foundational numeracy, environmental curiosity, and daily spoken English alongside computer fundamentals and moral values.',
    subjects: [
      'Tamil',
      'English',
      'Mathematics',
      'Science',
      'Social Science',
      'Hindi',
      'Computer Science',
      'General Knowledge',
      'Moral Education',
      'Physical Education',
      'Fine Arts & Drawing',
      'Spoken English',
    ],
  },
  {
    level: 'Middle Level',
    grades: 'Standards VI to VIII',
    description:
      'Deepening conceptual depth across laboratory sciences, mathematics, languages, and digital fluency while fostering public speaking and analytical reasoning.',
    subjects: [
      'Tamil',
      'English',
      'Mathematics',
      'Science',
      'Social Science',
      'Hindi',
      'Computer Science',
      'General Knowledge',
      'Moral Education',
      'Physical Education',
      'Drawing',
      'Spoken English',
    ],
  },
  {
    level: 'Secondary Level',
    grades: 'Standards IX & X (SSLC)',
    description:
      'Focused preparation for the State Board secondary curriculum and examinations.',
    subjects: ['Tamil', 'English', 'Mathematics', 'Science', 'Social Science'],
  },
];

export const HSC_GROUPS = [
  {
    code: '2503',
    name: 'Group 1 — Bio-Mathematics',
    stream: 'MPCB',
    subjects: 'Tamil, English, Mathematics, Physics, Chemistry, Biology',
  },
  {
    code: '2502',
    name: 'Group 2 — Computer-Mathematics',
    stream: 'MPCC',
    subjects: 'Tamil, English, Mathematics, Physics, Chemistry, Computer Science',
  },
  {
    code: '2601',
    name: 'Group 3 — Pure Science & Computing',
    stream: 'PCBC / PCBZ',
    subjects: 'Tamil, English, Physics, Chemistry, Biology, Computer Science',
  },
  {
    code: '2702',
    name: 'Group 4 — Commerce & Applications',
    stream: 'Commerce',
    subjects: 'Tamil, English, Accountancy, Economics, Commerce, Computer Application',
  },
];

export const WORKING_HOURS = [
  { label: 'Student Arrival & Assembly', value: '09:00 AM campus arrival • 09:30 AM morning assembly' },
  { label: 'Office Hours (Mon–Sat)', value: '08:30 AM – 01:30 PM & 02:30 PM – 05:00 PM (closed Sundays & holidays)' },
  { label: 'Interaction with Principal', value: '11:30 AM – 12:30 PM & 03:00 PM – 04:00 PM' },
  { label: 'Interaction with Correspondent', value: '10:00 AM – 11:00 AM & 05:00 PM – 06:00 PM' },
];

export const FEE_TERMS = [
  { term: 'Term I', period: 'June to August', dueDate: '5th of June' },
  { term: 'Term II', period: 'September to November', dueDate: '5th of September' },
  { term: 'Term III', period: 'December to February', dueDate: '5th of December' },
];

export const SCHOOL_RULES = [
  'Children who have completed 3 years of age are eligible for L.K.G., and those who have completed 5 years are eligible for Standard I.',
  'An official Birth Certificate must accompany the application form; transfer students must submit both Transfer Certificate and Birth Certificate.',
  'Every student must carry their School Handbook daily.',
  'Students must wear neat, trim uniforms; boys must keep hair trimmed at regular intervals.',
  'All students must attend the morning prayer assembly without fail.',
  'Latecomers will not be admitted to class without written permission from the Principal.',
  'Leave letters must carry a parent signature; 10 days of continuous unapproved absence leads to removal from the rolls.',
  'Parents or relatives may meet students or teachers during school hours only with prior permission from the Principal; all enquiries begin at the school office.',
  'No student may leave the campus during school hours without the Principal’s prior approval.',
  'Parents are requested to monitor daily homework completion and pay fees on time; fees once paid are non-refundable.',
  'Promotion to the next class depends on regular examination marks, homework, attendance, and final exam performance.',
  'Students must not wear gold ornaments to school.',
];

export const BOARD_RESULTS_2025_26 = {
  headline: '2025–2026 Board Exam Results',
  achievement: 'Veppanapalli Block 1st Rank Continuously',
  class12: {
    label: 'Class XII (HSC)',
    outOf: 600,
    highlights: [
      { label: 'Students Above 500', value: '24' },
      { label: 'Students Above 450', value: '51' },
      { label: '100/100 Centums', value: '06' },
    ],
    centums: [
      { subject: 'Chemistry', count: '02' },
      { subject: 'Computer Science', count: '02' },
      { subject: 'Mathematics', count: '01' },
      { subject: 'Computer Application', count: '01' },
    ],
    topThree: [
      {
        rank: 1,
        name: 'Sukanthi G. R.',
        regNo: '3378215',
        score: '588',
        outOf: 600,
        subjects: [
          { subject: 'Tamil', mark: '098' },
          { subject: 'English', mark: '098' },
          { subject: 'Physics', mark: '095' },
          { subject: 'Chemistry', mark: '100' },
          { subject: 'Biology', mark: '099' },
          { subject: 'Mathematics', mark: '098' },
        ],
      },
      {
        rank: 2,
        name: 'Rupha Shree P.',
        regNo: '3378204',
        score: '587',
        outOf: 600,
        subjects: [
          { subject: 'Tamil', mark: '097' },
          { subject: 'English', mark: '097' },
          { subject: 'Physics', mark: '095' },
          { subject: 'Chemistry', mark: '098' },
          { subject: 'Biology', mark: '098' },
          { subject: 'Mathematics', mark: '100' },
        ],
      },
      {
        rank: 3,
        name: 'Shri Vidhya S.',
        score: '557',
        outOf: 600,
      },
    ] as Topper[],
    achievers: [
      { name: 'S. K. Priyanka', score: '554', outOf: 600 },
      { name: 'M. Prabha', score: '545', outOf: 600 },
      { name: 'P. Gunavadhi', score: '544', outOf: 600 },
      { name: 'K. Satheesh', score: '543', outOf: 600 },
      { name: 'G. Preetha', score: '539', outOf: 600 },
      { name: 'G. Pavithra', score: '536', outOf: 600 },
      { name: 'G. Pavithra', score: '534', outOf: 600 },
      { name: 'N. Rajesh', score: '534', outOf: 600 },
      { name: 'M. Kadhir', score: '531', outOf: 600 },
      { name: 'P. Jeeveeka Shree', score: '529', outOf: 600 },
      { name: 'P. Navarasu', score: '526', outOf: 600 },
      { name: 'S. Hema Sri', score: '522', outOf: 600 },
      { name: 'P. Abi Shree', score: '521', outOf: 600 },
      { name: 'A. Trilochan', score: '515', outOf: 600 },
      { name: 'A. Leehana', score: '513', outOf: 600 },
      { name: 'M. Yogasri', score: '511', outOf: 600 },
      { name: 'V. Krithika', score: '509', outOf: 600 },
      { name: 'E. Thirupathi', score: '504', outOf: 600 },
      { name: 'R. Vennila', score: '503', outOf: 600 },
      { name: 'B. Dharsan Kumar', score: '503', outOf: 600 },
      { name: 'S. Arun', score: '501', outOf: 600 },
    ] as Topper[],
  },
  class10: {
    label: 'Class X (SSLC)',
    outOf: 500,
    highlights: [
      { label: 'Students Above 450', value: '32' },
      { label: 'Students Above 400', value: '57' },
      { label: '100/100 Centums', value: '14' },
    ],
    centums: [
      { subject: 'Science', count: '09' },
      { subject: 'Social Science', count: '04' },
      { subject: 'Mathematics', count: '01' },
    ],
    topThree: [
      { rank: 1, name: 'K. Divya', score: '495', outOf: 500 },
      { rank: 2, name: 'S. V. Harini', score: '493', outOf: 500 },
      { rank: 3, name: 'N. Jeevitha', score: '490', outOf: 500 },
    ] as Topper[],
    achievers: [
      { name: 'A. Jeevan', score: '487', outOf: 500 },
      { name: 'S. Gurusaran', score: '487', outOf: 500 },
      { name: 'S. Kamaliga', score: '485', outOf: 500 },
      { name: 'B. Devadharshini', score: '485', outOf: 500 },
      { name: 'V. Saranya', score: '484', outOf: 500 },
      { name: 'A. Saliha Iram', score: '481', outOf: 500 },
      { name: 'S. Jotheswaran', score: '481', outOf: 500 },
      { name: 'K. Shiritha', score: '480', outOf: 500 },
    ] as Topper[],
  },
};

export const ACADEMIC_ADVANTAGES = [
  'School curriculum from Pre-KG through Standard XII',
  'Four Higher Secondary groups listed on the school curriculum page',
  'Tamil, English, and Hindi are listed among primary and middle school subjects',
  'Competitive-exam study and Abacus are named among the school objectives',
  'School bus transport is listed among campus facilities; contact the school for route details',
  'Campus facilities include five laboratories, smart classrooms, a play area, and RO water',
];

export const LABORATORIES: LabDetail[] = [
  {
    id: 'physics-lab',
    title: 'Physics Laboratory',
    image: '/assets/images/laboratories/physics-lab.jpg',
    alt: 'Physics laboratory benches and circuit trainers at Shri Maruthi School',
    focus: 'Optics, electricity, magnetism, and mechanics practical training for Classes IX–XII.',
    equipment: ['Optical benches & prisms', 'Logic trainer boards & circuit meters', 'Dedicated tiled workstations'],
  },
  {
    id: 'chemistry-lab',
    title: 'Chemistry Laboratory',
    image: '/assets/images/laboratories/chemistry-lab.jpg',
    alt: 'Chemistry laboratory titration stations and glassware',
    focus: 'Volumetric titration, salt analysis, and reagent experimentation with ventilated shelving.',
    equipment: ['Burette titration stands', 'Analytical reagents & glassware', 'Ventilated practical islands'],
  },
  {
    id: 'biology-lab',
    title: 'Biology Laboratory',
    image: '/assets/images/laboratories/biology-lab.jpg',
    alt: 'Biology laboratory hexagonal tables with compound microscopes',
    focus: 'Cellular microscopy, anatomical models, and zoological chart studies for Group 1 & 3 learners.',
    equipment: ['Hexagonal collaborative lab tables', 'Compound optical microscopes', 'Anatomical models & charts'],
  },
  {
    id: 'botany-lab',
    title: 'Botany Laboratory',
    image: '/assets/images/laboratories/botany-lab.jpg',
    alt: 'Row of monocular and compound microscopes inside the Botany Lab',
    focus: 'Plant anatomy, slide preparation, and botanical specimen observation.',
    equipment: ['Row of dual-grade microscopes', 'Prepared plant tissue slides', 'Natural window lighting'],
  },
  {
    id: 'computer-lab',
    title: 'Computer Science Laboratory',
    image: '/assets/images/laboratories/computer-lab.jpg',
    alt: 'Computer Science lab rows with desktop workstations',
    focus: 'Practical programming, office applications, and digital literacy from Primary to HSC.',
    equipment: ['Multi-row individual desktop stations', 'Dedicated instructor terminal & printer', 'Bright, ventilated lab hall'],
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: 'smart-class',
    title: 'Digital Smart Classrooms',
    category: 'Campus',
    description: 'Ceiling-mounted projection and interactive visual modules for deeper concept retention.',
    image: '/assets/images/classrooms/smart-class.jpg',
    alt: 'Teacher presenting interactive visual lesson on a smart board',
  },
  {
    id: 'classroom',
    title: 'Structured Classrooms',
    category: 'Campus',
    description: 'Well-lit, ventilated classrooms supporting focused daily instruction.',
    image: '/assets/images/classrooms/classroom.jpg',
    alt: 'Teacher conducting an English lesson in classroom',
  },
  {
    id: 'transport',
    title: 'School Bus Transport',
    category: 'Support',
    description: 'School bus transport is listed among the campus facilities. Contact the school for current route information.',
    image: '/assets/images/gallery/DSC_7703.JPG',
    alt: 'Yellow Shri Maruthi school buses parked on campus',
  },
  {
    id: 'kids-play',
    title: 'Kids Play Area',
    category: 'Campus',
    description: 'Dedicated Playway slides, swings, and shaded outdoor recreation for Pre-Primary children.',
    image: '/assets/images/campus/kida-play-area.jpg',
    alt: 'Outdoor kids play area with slides and shade trees',
  },
  {
    id: 'ro-water',
    title: 'RO Drinking Water Facility',
    category: 'Support',
    description: 'Multi-stage purified RO drinking water plant maintaining hygienic hydration on campus.',
    image: '/assets/images/campus/ro-water-facility.jpg',
    alt: 'Campus RO water purification unit',
  },
  ...LABORATORIES.map((lab) => ({
    id: lab.id,
    title: lab.title,
    category: 'Labs' as const,
    description: lab.focus,
    image: lab.image,
    alt: lab.alt,
  })),
];

export const SPORTS_HIGHLIGHTS = [
  {
    id: 'volleyball',
    title: 'Volleyball',
    note: 'Zonal U-14 Girls Champions',
    image: '/assets/images/gallery/DSC_7768.JPG',
    alt: 'Students playing volleyball on the campus court',
    description: 'Outdoor campus volleyball court with regular team drills and inter-school zonal competition.',
  },
  {
    id: 'physical-training',
    title: 'Physical Training & Athletics',
    note: 'Morning Conditioning',
    image: '/assets/images/gallery/DSC_7581.JPG',
    alt: 'Students participating in outdoor physical training stretches',
    description: 'Guided mass physical conditioning, stamina drills, and inter-house athletic training.',
  },
  {
    id: 'yoga',
    title: 'Yoga & Meditation',
    note: 'Daily Balance',
    image: '/assets/images/gallery/DSC_7591.JPG',
    alt: 'Students practicing synchronized yoga postures indoors',
    description: 'Posture alignment, pranayama, and mindfulness sessions fostering calm academic focus.',
  },
  {
    id: 'karate',
    title: 'Karate & Self-Protection',
    note: 'Martial Discipline',
    image: '/assets/images/sports/karate.jpg',
    alt: 'Students practicing martial arts karate formation outdoors',
    description: 'Structured karate and Silambam coaching building agility, self-defense awareness, and poise.',
  },
  {
    id: 'kho-kho',
    title: 'Kho Kho & Team Games',
    note: 'Speed & Teamwork',
    image: '/assets/images/sports/kho-kho.jpg',
    alt: 'Students playing Kho Kho on the school ground',
    description: 'Traditional high-energy court games including Kho Kho, Kabaddi, Handball, and Hockey.',
  },
];

export const CO_CURRICULAR_LIST = [
  { name: 'Elocution & Debate', detail: 'English and Tamil Literary Association oratorical training.' },
  { name: 'Singing, Music & Dance', detail: 'Classical and cultural stage performances across annual celebrations.' },
  { name: 'Drawing & Handwriting', detail: 'Fine-arts expression and penmanship competitions.' },
  { name: 'Silambam & Karate', detail: 'Traditional Tamil martial art and modern self-defense coaching.' },
  { name: 'Abacus & Chess', detail: 'Mental arithmetic speed and strategic board-game tournaments.' },
  { name: 'Scouts & Guides', detail: 'Civic service, outdoor camps, and community leadership.' },
];

export const ZONAL_ACHIEVEMENTS = [
  { title: 'U-14 Girls Volleyball', event: 'Veppanapalli Zonal Sports Meet 2023–24', image: '/assets/images/achievements/award-1.jpg' },
  { title: 'U-19 Boys Handball', event: 'Veppanapalli Zonal Sports Meet 2023–24', image: '/assets/images/achievements/award-2.jpg' },
  { title: 'U-17 Girls Kabaddi', event: 'Veppanapalli Zonal Sports Meet 2023–24', image: '/assets/images/achievements/award-3.jpg' },
  { title: 'U-19 Girls Hockey', event: 'Veppanapalli Zonal Sports Meet 2023–24', image: '/assets/images/achievements/award-4.jpg' },
  { title: '2nd National Level Silambam Championship', event: 'J.A. Silambam Academy, Bangalore', image: '/assets/images/achievements/new-1.jpg' },
  { title: 'Silambam Podium Winners', event: 'National Level Silambam Medals', image: '/assets/images/achievements/new-2.jpg' },
  { title: 'Championship Trophy Collection', event: 'Inter-School Academic & Sports Trophies', image: '/assets/images/achievements/award-13.jpg' },
  { title: 'Veppanapalli Block Toppers', event: 'State Board Excellence Awards', image: '/assets/images/achievements/award-17.jpg' },
];

export const EVENT_COLLAGES = [
  { title: 'Science Exhibition', src: '/assets/images/events/science-exhibition.jpg' },
  { title: 'Science Exhibition Showcase', src: '/assets/images/events/science-exhibition-2.jpg' },
  { title: 'Dr. A. P. J. Abdul Kalam Birthday', src: '/assets/images/events/abdul-kalam-birthday.jpg' },
  { title: 'Children’s Day Celebration', src: '/assets/images/events/childrents-day.jpg' },
  { title: 'Independence Day', src: '/assets/images/events/independance-day.jpg' },
  { title: 'Krishna Jayanthi', src: '/assets/images/events/krishna-jayanthi.jpg' },
  { title: 'Christmas Celebration', src: '/assets/images/events/christmas.jpg' },
  { title: 'Educational Excursion', src: '/assets/images/events/excursion.jpg' },
  { title: 'Save Water Awareness', src: '/assets/images/events/save-water.jpg' },
  { title: 'Dengue Awareness Drive', src: '/assets/images/events/dengue.jpg' },
  { title: 'Annual Awards Day', src: '/assets/images/events/awards.jpg' },
  { title: 'Academic Honours Ceremony', src: '/assets/images/events/awards1.jpg' },
];

export const CAMPUS_GALLERY_PHOTOS: GalleryPhoto[] = [
  { id: 'g-1', src: '/assets/images/gallery/DSC_7462.JPG', title: 'Main Academic Block & Bus Courtyard', category: 'Campus', width: 1500, height: 1000, alt: 'Three-story yellow campus building with school buses' },
  { id: 'g-2', src: '/assets/images/gallery/SBD_2020.JPG', title: 'Campus Front Entrance & Gate', category: 'Campus', width: 1500, height: 1000, alt: 'Front road entrance to Shri Maruthi Matriculation Higher Secondary School' },
  { id: 'g-3', src: '/assets/images/gallery/DSC_7471.JPG', title: 'Full-Campus Morning Assembly', category: 'Campus', width: 1500, height: 1000, alt: 'Elevated view of morning student assembly in the courtyard' },
  { id: 'g-4', src: '/assets/images/gallery/DSC_7703.JPG', title: 'S.M.M.S. School Bus Fleet', category: 'Campus', width: 1500, height: 1000, alt: 'Fifteen yellow SMMS school buses parked in formation' },
  { id: 'g-5', src: '/assets/images/gallery/DSC_7768.JPG', title: 'Campus Volleyball Match', category: 'Sports', width: 1500, height: 1000, alt: 'Students playing volleyball on campus' },
  { id: 'g-6', src: '/assets/images/gallery/DSC_7581.JPG', title: 'Morning Physical Training', category: 'Sports', width: 1500, height: 1000, alt: 'Students doing outdoor physical exercises' },
  { id: 'g-7', src: '/assets/images/gallery/DSC_7591.JPG', title: 'Indoor Yoga Practice', category: 'Activities', width: 1500, height: 1000, alt: 'Students practicing yoga indoors' },
  { id: 'g-8', src: '/assets/images/gallery/DSC_7774.JPG', title: 'Indoor Carrom & Strategy Games', category: 'Activities', width: 1500, height: 1000, alt: 'Students playing carrom board inside campus' },
  { id: 'g-9', src: '/assets/images/gallery/DSC_7652.JPG', title: 'Science Lab Circuit Equipment', category: 'Campus', width: 1500, height: 1000, alt: 'Science experiment board setup' },
  { id: 'g-10', src: '/assets/images/gallery/DSC_7648.JPG', title: 'Collaborative Lab Practicals', category: 'Campus', width: 1500, height: 1000, alt: 'Students observing science models in lab' },
  { id: 'g-11', src: '/assets/images/gallery/DSC_7823.JPG', title: 'March-Past & Parade Practice', category: 'Sports', width: 1500, height: 1000, alt: 'Students marching with flag on sports field' },
  { id: 'g-12', src: '/assets/images/gallery/DSC_7833.JPG', title: 'Class Seminar & Group Learning', category: 'Activities', width: 1500, height: 1000, alt: 'Students gathered in auditorium seminar' },
  ...EVENT_COLLAGES.slice(0, 8).map((ev, i) => ({
    id: `ev-${i}`,
    src: ev.src,
    title: ev.title,
    category: 'Events' as const,
    width: 2000,
    height: 1414,
    alt: ev.title,
  })),
  ...ZONAL_ACHIEVEMENTS.slice(0, 6).map((aw, i) => ({
    id: `aw-${i}`,
    src: aw.image,
    title: aw.title,
    category: 'Achievements' as const,
    width: 1280,
    height: 853,
    alt: aw.title,
  })),
];
