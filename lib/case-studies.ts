export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  sector: string;
  description: string;
  image: string;
  imageAlt: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  outcomes: string[];
  technology: string[];
  faqs: Array<{ question: string; answer: string }>;
  externalUrl?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sims-college',
    title: 'SIMS College Website and Admissions Experience',
    client: 'SIMS College',
    sector: 'Medical education',
    description:
      'A web application and admissions experience for SIMS College, with information pathways and quick-apply enquiry journeys.',
    image: '/images/sims/sims-case-study-hero.webp',
    imageAlt: 'SIMS College website and admissions experience preview',
    challenge:
      'The existing portfolio describes a need for a modern college web experience with clear program information and an admissions enquiry journey.',
    approach: [
      'Built a Next.js web application, as identified in the existing portfolio.',
      'Structured key information and quick-apply enquiry pathways.',
      'Used the existing project screenshots to document the implemented experience.',
    ],
    deliverables: ['College website experience', 'Admissions and enquiry pathways', 'Responsive web interface'],
    outcomes: [
      'The current portfolio reports a 98/100 PageSpeed score; measurement date and test conditions are not specified there.',
      'Existing portfolio material describes the admissions experience as available around the clock.',
    ],
    technology: ['Next.js'],
    faqs: [
      { question: 'What project evidence is published for SIMS College?', answer: 'The current portfolio includes screenshots, describes a Next.js web application and reports a 98/100 PageSpeed score. The measurement date and test conditions are not specified in the published project material.' },
      { question: 'Can I view the live SIMS College website?', answer: 'A link to the live website is provided on this case study page.' },
    ],
    externalUrl: 'https://sims.college/',
  },
  {
    slug: 'aspire-academy',
    title: 'Aspire Academy Admissions Portal',
    client: 'Aspire Academy',
    sector: 'Sports coaching and education',
    description:
      'An admissions-focused website experience for sports coaching and defence preparation programs.',
    image: '/images/aspire/aspire-case-study-hero.webp',
    imageAlt: 'Aspire Academy admissions portal preview',
    challenge:
      'The existing portfolio describes the need to present coaching programs and make prospective-student enquiry and registration steps easier to follow.',
    approach: [
      'Created a mobile-focused admissions information and registration journey.',
      'Included quick enquiry routing as described in the current portfolio.',
      'Used existing screenshots to illustrate the published interface.',
    ],
    deliverables: ['Program information pages', 'Registration and enquiry experience', 'Mobile web interface'],
    outcomes: [
      'The current portfolio reports a 97/100 mobile speed score; measurement date and test conditions are not specified there.',
      'The existing portfolio describes WhatsApp enquiry routing.',
    ],
    technology: ['Project-specific technology details are not fully documented in the published portfolio material.'],
    faqs: [
      { question: 'What does the Aspire Academy project include?', answer: 'The existing portfolio describes an admissions portal for sports coaching and defence preparation, including mobile-focused registration and WhatsApp enquiry routing.' },
      { question: 'What performance figure is published?', answer: 'The existing portfolio reports a 97/100 mobile speed score. It does not specify the measurement date or test conditions.' },
    ],
    externalUrl: 'https://www.theaspireacademy.in/',
  },
  {
    slug: 'college-portal',
    title: 'College Portal for Universities',
    client: 'Client name not published in current project material',
    sector: 'Higher education',
    description:
      'A college portal concept connecting academic, examination and student lifecycle information in a unified digital experience.',
    image: '/images/college-portal/college-conversion-ui.webp',
    imageAlt: 'College portal course pathways and quick-apply interface',
    challenge:
      'The existing portfolio describes higher-education workflows spanning faculty, examinations, student lifecycle and program information.',
    approach: [
      'Organized the portal around institutional program and student journeys.',
      'Included course pathway and quick-apply interface examples in existing screenshots.',
      'Kept project-specific modules and requirements subject to institutional confirmation.',
    ],
    deliverables: ['College portal interface', 'Program and course information experience', 'Student enquiry pathways'],
    outcomes: [
      'Existing portfolio material references NEP 2020 credit allocation and NAAC-related workflows.',
      'No independently verified performance or outcome metric is published for this project.',
    ],
    technology: ['Project-specific technology details are not published in the current portfolio material.'],
    faqs: [
      { question: 'Is the client name published?', answer: 'No. The current project material labels it as a college portal for universities and does not publish a client name.' },
      { question: 'What features are shown in the project material?', answer: 'The current portfolio references academic, examination and student lifecycle workflows, with screenshots showing course pathways and an enquiry experience.' },
    ],
  },
  {
    slug: 'parent-student-portal',
    title: 'Parent-Student Portal for Schools',
    client: 'Client name not published in current project material',
    sector: 'School education',
    description:
      'A mobile-oriented school portal concept for everyday attendance, homework, circular and fee information.',
    image: '/images/parent-portal/school-portal-hero.webp',
    imageAlt: 'School parent and student portal preview',
    challenge:
      'The existing portfolio describes school communication spread across noisy channels, with families needing convenient access to updates.',
    approach: [
      'Designed a school-facing portal experience for parent and student access.',
      'Presented attendance, homework, circular and fee-related information in the existing screenshots.',
      'Kept school-specific roles, data and communication policies within project scope.',
    ],
    deliverables: ['Parent and student portal interface', 'Attendance and daily update views', 'Circular, homework and fee-information views'],
    outcomes: [
      'The current portfolio includes four portal screen-tour experiences.',
      'No client name or independently verified outcome metric is published for this project.',
    ],
    technology: ['Project-specific technology details are not published in the current portfolio material.'],
    faqs: [
      { question: 'What school portal features are documented?', answer: 'Existing project material shows attendance, homework, circular and fee-information views, along with four screen-tour experiences.' },
      { question: 'Is the school client named?', answer: 'No. The current portfolio does not publish a client name for this portal.' },
    ],
  },
];

export const CASE_STUDY_SLUGS = CASE_STUDIES.map(({ slug }) => slug);
