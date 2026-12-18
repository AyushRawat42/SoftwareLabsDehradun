export type CaseStudy = {
  slug: string;
  title: string;
  metaTitle: string;
  client: string;
  sector: string;
  description: string;
  directAnswer?: string;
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
    metaTitle: 'SIMS College Dehradun SEO Case Study | Software Lab',
    client: 'SIMS College',
    sector: 'Medical education',
    description:
      'Next.js admissions portal, 98/100 PageSpeed, technical SEO, and GA4/GTM tracking for SIMS College in Dehradun, built for nursing & paramedical leads.',
    image: '/images/sims/sims-case-study-hero.webp',
    imageAlt: 'SIMS College website and admissions experience preview',
    challenge:
      'SIMS College needed a fast, modern institutional web experience with clear nursing and paramedical program information and a friction-free admissions enquiry journey.',
    approach: [
      'Engineered a custom Next.js App Router web application tailored for mobile speed and technical SEO.',
      'Structured program pages and 24/7 quick-apply enquiry pathways for prospective students and parents.',
      'Integrated clean analytics and conversion tracking around key admissions actions.',
    ],
    deliverables: ['Next.js college website', 'Admissions and enquiry pathways', 'Responsive mobile-first interface'],
    outcomes: [
      '252,362 organic impressions (252K+) and 2,776 organic clicks (89% from mobile search) in Google Search Console during the first 6 months of engagement.',
      'Avg. Position 2.3 overall (1.9 on Mobile) with 839 queries ranking in the Top 10.',
      'Page-1 non-branded rankings: Top 5 for "medical college in dehradun" (Pos. 4.7) and Page 1 for "nursing college in dehradun" and "paramedical colleges in dehradun".',
      'Achieved a 98/100 PageSpeed score on production web benchmarks.',
    ],
    technology: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    faqs: [
      {
        question: 'What was built for SIMS College?',
        answer:
          'We built a custom Next.js web application featuring program pathways, quick-apply admissions flows, and a 98/100 PageSpeed technical foundation.',
      },
      {
        question: 'Can I view the live SIMS College website?',
        answer: 'Yes, a direct link to the live SIMS College website is included on this case study page.',
      },
    ],
    externalUrl: 'https://sims.college/',
  },
  {
    slug: 'aspire-academy',
    title: 'Aspire Academy Admissions Portal',
    metaTitle: 'Aspire Academy Dehradun SEO Case Study | Software Lab',
    client: 'Aspire Academy',
    sector: 'Sports coaching and education',
    description:
      'Mobile-first admissions portal (97/100 mobile speed) with local SEO and instant WhatsApp enquiry routing for Aspire Sports & Defence Academy Dehradun.',
    image: '/images/aspire/aspire-case-study-hero.webp',
    imageAlt: 'Aspire Academy admissions portal preview',
    challenge:
      'Aspire Academy needed to present specialized coaching programs clearly and make prospective-student enquiry and registration effortless for local parents and students.',
    approach: [
      'Created a mobile-focused admissions information and registration journey.',
      'Added instant WhatsApp enquiry routing for faster counselor follow-up.',
      'Optimized media assets and layout performance for fast mobile loading.',
    ],
    deliverables: ['Program information pages', 'Registration and enquiry experience', 'Mobile-first web interface'],
    outcomes: [
      '20+ direct Google calls and 20+ website enquiries captured through Google visibility and conversion routing.',
      'Achieved a 97/100 mobile speed score on production performance checks.',
      'Streamlined direct WhatsApp and form-based admissions enquiries.',
    ],
    technology: ['Next.js', 'React', 'Tailwind CSS', 'WhatsApp Enquiry Routing'],
    faqs: [
      {
        question: 'What does the Aspire Academy project include?',
        answer:
          'It includes a mobile-first admissions portal for sports coaching and defence preparation programs with batch information and instant WhatsApp enquiry routing.',
      },
      {
        question: 'How fast is the Aspire Academy mobile experience?',
        answer: 'The production build achieved a 97/100 mobile speed score for fast browsing on cellular connections.',
      },
    ],
    externalUrl: 'https://www.theaspireacademy.in/',
  },
  {
    slug: 'college-portal',
    title: 'College Portal for Universities',
    metaTitle: 'University & College ERP Portal Case Study | Software Lab',
    client: 'Higher Education Institution (Confidential)',
    sector: 'Higher education',
    description:
      'Unified college portal architecture connecting faculty, examinations, NEP 2020 credit allocation, NAAC compliance reporting, and student lifecycles.',
    directAnswer:
      'Software Lab designed and engineered a unified Higher Education Campus ERP and college portal built with Next.js, React, TypeScript, and PostgreSQL. The platform connects faculty operations, examination management, student lifecycle tracking, NEP 2020 credit allocation, and continuous NAAC compliance reporting while giving prospective applicants clear course pathways and quick-apply workflows.',
    image: '/images/college-portal/college-conversion-ui.webp',
    imageAlt: 'College portal course pathways and quick-apply interface',
    challenge:
      'Higher-education institutions often manage faculty, examinations, student lifecycle, and program pathways across disconnected systems.',
    approach: [
      'Organized the campus portal around institutional program discovery and student lifecycle journeys.',
      'Built structured course pathway views and quick-apply inquiry interfaces.',
      'Architected modular workflows aligned with NEP 2020 credit structures and NAAC documentation.',
    ],
    deliverables: ['College portal interface', 'Program and course information experience', 'Student enquiry and academic workflows'],
    outcomes: [
      'Supports NEP 2020 credit allocation and continuous NAAC reporting workflows.',
      'Unifies faculty, examination, and student lifecycle operations in one portal.',
    ],
    technology: ['Next.js', 'React', 'TypeScript', 'PostgreSQL'],
    faqs: [
      {
        question: 'Who is the College Portal designed for?',
        answer:
          'It is engineered for colleges and universities seeking a unified campus portal for academic administration, student lifecycle, and admissions.',
      },
      {
        question: 'What workflows does the portal support?',
        answer:
          'The portal supports academic administration, examination workflows, NEP 2020 credit allocation, NAAC-ready reporting, course pathways, and student enquiry flows.',
      },
    ],
  },
  {
    slug: 'parent-student-portal',
    title: 'Parent-Student Portal for Schools',
    metaTitle: 'School Parent-Student Portal Case Study | Software Lab',
    client: 'K-12 Partner School (Confidential)',
    sector: 'School education',
    description:
      'Mobile-first school ERP and parent-student portal centralizing daily attendance, homework logs, official circulars, and fee ledgers in one interface.',
    image: '/images/parent-portal/school-portal-hero.webp',
    imageAlt: 'School parent and student portal preview',
    challenge:
      'School communication is frequently scattered across noisy messaging groups, making it hard for parents to track attendance, circulars, homework, and fee schedules.',
    approach: [
      'Designed a mobile-first school portal experience for parent and student access.',
      'Organized daily attendance, homework logs, official circulars, and fee ledgers into clean, role-based views.',
      'Structured permissions around school administration and parent communication policies.',
    ],
    deliverables: ['Parent and student portal interface', 'Attendance and daily update views', 'Circular, homework and fee-information views'],
    outcomes: [
      'Replaces ad-hoc messaging broadcasts with four dedicated mobile screen-tour modules.',
      'Centralizes attendance, homework, circulars, and fee records in one family-friendly portal.',
    ],
    technology: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    faqs: [
      {
        question: 'What school portal features are included?',
        answer:
          'The platform provides dedicated views for daily attendance, homework tracking, official school circulars, fee ledgers, and report-card updates.',
      },
      {
        question: 'Can the portal be customized to our school policies?',
        answer:
          'Yes. User roles, permissions, fee structures, and communication workflows are configured around each school’s operational requirements.',
      },
    ],
  },
];

export const CASE_STUDY_SLUGS = CASE_STUDIES.map(({ slug }) => slug);
