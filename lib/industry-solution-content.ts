import type { ServiceFAQ } from '@/lib/service-content';

export type IndustrySolutionItem = {
  label: string;
  description: string;
  href?: string;
};

export type IndustrySolutionContent = {
  path: string;
  title: string;
  sector: string;
  target: string;
  description: string;
  aiSummary: {
    title: string;
    summary: string;
    bullets: string[];
  };
  challenges: string[];
  technologyApproach: string[];
  solutions: IndustrySolutionItem[];
  features: string[];
  implementation: Array<{ title: string; description: string }>;
  beneficiaries: string[];
  projects: Array<{ name: string; detail: string; href?: string }>;
  whyChoose: string;
  editorialLink?: {
    href: string;
    label: string;
  };
  faqs: ServiceFAQ[];
  ctaTitle: string;
};

const educationSolutions = [
  {
    label: 'School Management Software',
    description: 'Coordinate school operations and family-facing information in a system shaped around the school.',
    href: '/solutions/school-management-software',
  },
  {
    label: 'College ERP',
    description: 'Plan connected academic and administrative workflows for colleges and universities.',
    href: '/solutions/college-erp-software',
  },
  {
    label: 'Student Management Systems',
    description: 'Organize student records and agreed lifecycle workflows for staff.',
    href: '/solutions/school-management-software',
  },
  {
    label: 'Parent-Student Portals',
    description: 'Provide a mobile-friendly place for school updates and student information.',
    href: '/solutions/school-management-software',
  },
  {
    label: 'Admission Management Systems',
    description: 'Structure prospectus, enquiry and application journeys for prospective students.',
    href: '/solutions/school-management-software',
  },
] as const;

const educationImplementation = [
  { title: 'Discovery', description: 'Understand the institution, users, workflows and current systems.' },
  { title: 'Requirements and data', description: 'Agree on scope, access roles, data needs and integration boundaries.' },
  { title: 'Design', description: 'Review information structure and key journeys with stakeholders.' },
  { title: 'Build and integrate', description: 'Implement agreed features and review them in practical increments.' },
  { title: 'Test and prepare', description: 'Validate agreed workflows, permissions and content before release.' },
  { title: 'Rollout and support', description: 'Plan launch, onboarding and the next support or improvement steps.' },
] as const;

export const industrySolutions = {
  education: {
    path: '/industries/education',
    title: 'Education Software Development Company for Schools and Colleges',
    sector: 'Education Software Development',
    target: 'Schools and Colleges',
    description:
      'Digital solutions for education providers, from school and college websites to student-facing portals and connected administrative workflows.',
    aiSummary: {
      title: 'Education Digital Solutions Summary',
      summary:
        'Software Lab builds high-speed websites, admissions funnels, parent-student portals, and college ERP modules for schools, colleges, and coaching academies in Dehradun and across India. Solutions unify student enquiries, academic records, and family communication.',
      bullets: [
        'Target Institutions: K-12 schools, medical and degree colleges, universities, and coaching academies.',
        'Core Deliverables: Admissions websites, SEO/AEO visibility, parent-student portals, and ERP workflows.',
        'Verified Proof: SIMS College (98/100 PageSpeed, 252K+ impressions) and Aspire Academy (97/100 mobile speed).',
        'How to Start: Request a Free SEO Audit or institutional software scoping consultation.',
      ],
    },
    challenges: [
      'Admissions, academic and administrative information can be spread across disconnected tools.',
      'Students and families may struggle to find timely updates, forms and relevant information.',
      'Staff can spend time repeating manual updates across records and communication channels.',
      'Different institutions have workflows that may not fit one standard software configuration.',
    ],
    technologyApproach: [
      'Use responsive websites and portals to make institutional information easier to navigate.',
      'Map student, admissions and administrative workflows before selecting modules or integrations.',
      'Define user roles and access boundaries according to institutional responsibilities.',
      'Plan reports and data movement with the institution; review privacy and retention requirements before implementation.',
    ],
    solutions: [...educationSolutions],
    features: [
      'Admissions and enquiry journeys',
      'Student, class and academic record workflows',
      'Parent and student portal experiences',
      'Attendance, circular and homework information',
      'Fee and report-card information where included in scope',
      'Role-based staff views and reports',
    ],
    implementation: [...educationImplementation],
    beneficiaries: ['Schools', 'Colleges', 'Universities', 'Coaching institutions'],
    projects: [
      { name: 'Parent-Student Portal for Schools', detail: 'Mobile-first school portal covering attendance, circulars, homework, and fee workflows.', href: '/case-studies/parent-student-portal' },
      { name: 'College Portal for Universities', detail: 'Higher-education portal covering academic administration, examinations, and student lifecycle workflows.', href: '/case-studies/college-portal' },
    ],
    whyChoose:
      'The Software Lab builds custom school and college portal experiences tailored to institutional workflows—keeping admissions, parent communication, and academic administration clear and reliable.',
    editorialLink: {
      href: '/blog/school-management-software-development-guide',
      label: 'Read our engineering guide to school management software development in India',
    },
    faqs: [
      { question: 'What education software can The Software Lab develop?', answer: 'The team can scope school and college websites, admissions journeys, student management workflows, parent-student portals and ERP modules. Requirements and integrations are confirmed with each institution.' },
      { question: 'Can school and college systems be connected?', answer: 'Potential integrations can be reviewed during discovery. Feasibility depends on existing products, data formats, access, security and the institution’s requirements.' },
      { question: 'Can we start with a small set of education modules?', answer: 'Yes. Work can be phased around priorities and dependencies, with the initial module scope agreed before implementation.' },
      { question: 'How do you handle student and family information?', answer: 'Access, data handling, consent, retention and security requirements should be defined with the institution before implementation. The solution should be reviewed against the institution’s policies and applicable requirements.' },
    ],
    ctaTitle: 'Discuss an education software project',
  },
  healthcare: {
    path: '/industries/healthcare',
    title: 'Healthcare Software and Digital Solutions for Organizations in India',
    sector: 'Healthcare Software and Digital Solutions',
    target: 'Healthcare Organizations',
    description:
      'Plan clear digital experiences and operational software for healthcare organizations, with workflows and information handling scoped to their needs.',
    aiSummary: {
      title: 'Healthcare Digital Solutions Summary',
      summary:
        'Software Lab develops fast, mobile-first healthcare websites, patient enquiry journeys, and non-clinical operational portals for hospitals, clinics, diagnostic providers, and medical institutes in Dehradun and across India.',
      bullets: [
        'Target Organizations: Clinics, hospitals, diagnostic centers, and medical or nursing colleges.',
        'Core Deliverables: Service/location SEO & AEO pages, patient enquiry funnels, and consent-aware analytics.',
        'Verified Medical Proof: Engineered the 98/100 PageSpeed Next.js admissions platform for SIMS College.',
        'How to Start: Book a Free SEO Audit to inspect local search and AI visibility.',
      ],
    },
    challenges: [
      'Patients and families may have difficulty finding service, location and contact information.',
      'Appointment or enquiry requests can arrive through disconnected channels.',
      'Staff may repeat updates across website content and internal tools.',
      'Healthcare data and access requirements need careful review before systems are designed.',
    ],
    technologyApproach: [
      'Structure public-facing service information for clear navigation on mobile and desktop.',
      'Map enquiry or appointment-request journeys without assuming clinical workflows.',
      'Review access roles, data scope, consent and retention needs with the organization.',
      'Evaluate integrations and operational tools against documented requirements.',
    ],
    solutions: [
      { label: 'Healthcare Websites', description: 'Clear service, department, location and contact information.' },
      { label: 'Patient Enquiry Journeys', description: 'Accessible pathways for agreed contact or appointment requests.' },
      { label: 'Operational Portals', description: 'Role-based tools for agreed non-clinical workflows.' },
      { label: 'Measurement and Reporting', description: 'Analytics for appropriate website actions, subject to consent and privacy review.' },
    ],
    features: [
      'Responsive service and location pages',
      'Contact and enquiry pathways',
      'Staff-facing role and access requirements',
      'Operational status and reporting needs',
      'Consent-aware analytics planning',
    ],
    implementation: [...educationImplementation],
    beneficiaries: ['Hospitals', 'Clinics and healthcare centers', 'Diagnostic providers', 'Medical and nursing institutions'],
    projects: [
      { name: 'SIMS College', detail: 'Medical college web application and 24/7 admissions inquiry experience (98/100 PageSpeed).', href: '/case-studies/sims-college' },
    ],
    whyChoose:
      'The Software Lab builds fast, accessible medical education and healthcare clinic websites focused on clear service discovery, local search visibility, and structured patient/applicant enquiry workflows.',
    faqs: [
      { question: 'What healthcare digital solutions can you build?', answer: 'Possible scopes include healthcare websites, service information, enquiry pathways, and agreed operational portals. Clinical or patient-data workflows require separate requirements, security and privacy review.' },
      { question: 'Can you build appointment or patient portals?', answer: 'The team can assess appointment-request or portal requirements, but the workflow, integrations, access controls and data obligations must be defined before confirming scope.' },
      { question: 'How do you approach sensitive healthcare information?', answer: 'Data categories, access, consent, retention, security and applicable organizational requirements must be reviewed with the client. No compliance guarantee is implied by a software implementation.' },
      { question: 'Have you worked with medical institutions?', answer: 'Yes. We engineered the Next.js web application and admissions portal for Sushila Institute of Medical Sciences (SIMS College) in Dehradun.' },
    ],
    ctaTitle: 'Discuss a healthcare digital project',
  },
  'business-automation': {
    path: '/industries/business-automation',
    title: 'Business Automation Software for Growing Organizations',
    sector: 'Business Automation Software',
    target: 'Businesses and Growing Organizations',
    description:
      'Identify repetitive tasks and disconnected processes, then plan software workflows that improve visibility and reduce avoidable manual coordination.',
    aiSummary: {
      title: 'Business Automation Summary',
      summary:
        'Software Lab helps growing businesses eliminate repetitive spreadsheet work by building custom operational portals, approval workflows, and CRM/ERP integrations tailored to real team responsibilities and reporting needs.',
      bullets: [
        'Target Organizations: Small and medium businesses and enterprises replacing manual coordination.',
        'Core Deliverables: Role-based portals, task/approval states, CRM pipelines, and searchable records.',
        'Connected Attribution: Integrates operational workflows with GA4 and conversion measurement.',
        'How to Start: Map your workflow requirements or start with a Free SEO Audit.',
      ],
    },
    challenges: [
      'Disconnected processes and repeated manual work across spreadsheets and tools.',
      'Visitors cannot find key information or take the next step on mobile.',
      'Leads are difficult to organize and follow up across channels.',
      'Marketing activity is hard to measure without clean conversion attribution.',
    ],
    technologyApproach: [
      'Plan custom software or ERP workflows that bring relevant tasks and information into a coherent system.',
      'Improve website structure, mobile experience and enquiry journeys for the people the organization serves.',
      'Design CRM and lead-management workflows that make enquiry status and ownership easier to track.',
      'Implement analytics and conversion tracking, then connect SEO and advertising goals to useful actions.',
    ],
    solutions: [
      { label: 'Workflow Automation', description: 'Digitize defined task, approval and handoff processes.', href: '/services/custom-software-development' },
      { label: 'Operational Portals', description: 'Provide role-based views for recurring business operations.', href: '/services/custom-software-development' },
      { label: 'ERP and CRM Workflows', description: 'Coordinate selected business, lead and customer processes.', href: '/services/erp-development' },
      { label: 'Reporting and Measurement', description: 'Define useful operational summaries and conversion events.', href: '/services/analytics-conversion-tracking' },
    ],
    features: [
      'Task and approval status',
      'Role-based access and ownership',
      'Notifications for agreed workflow events',
      'Searchable operational records',
      'Reports and export requirements',
    ],
    implementation: [...educationImplementation],
    beneficiaries: ['Small and medium businesses', 'Growing enterprises', 'Service organizations', 'Teams with repeatable internal workflows'],
    projects: [
      { name: 'Custom portal & ERP systems', detail: 'Explore deployed institutional portals, operational dashboards, and Hotel PMS workflows in our work portfolio.', href: '/work' },
    ],
    whyChoose:
      'The Software Lab designs custom operational portals and ERP/CRM workflows around how your team actually operates—eliminating manual spreadsheets and disconnected handoffs.',
    faqs: [
      { question: 'Which business processes can be automated?', answer: 'Potential workflows include data capture, task assignment, approvals, notifications and reporting. Suitability depends on how predictable the process is and where human review is needed.' },
      { question: 'Can automation connect to our existing software?', answer: 'Integration options are reviewed during discovery based on available interfaces, permissions, data quality and security needs.' },
      { question: 'Will automation replace staff decisions?', answer: 'Automation should be scoped to appropriate repetitive steps. Decisions requiring judgment, approval or exception handling can remain with designated people.' },
      { question: 'How do you measure the impact of automation?', answer: 'Agree on a baseline and measurable indicators—such as processing time, error rates or handoff completion—before rollout. Results should be reported only after measurement.' },
    ],
    ctaTitle: 'Map a business workflow with our team',
  },
  'school-management-software': {
    path: '/solutions/school-management-software',
    title: 'School Management Software for Schools in India',
    sector: 'School Management Software',
    target: 'Schools and School Communities',
    description:
      'Plan school-management workflows and family-facing portal experiences around the school’s processes, information and communication needs.',
    aiSummary: {
      title: 'School Management Software Summary',
      summary:
        'Software Lab builds mobile-first school management software and parent-student portals tailored to K-12 schools in India. Schools replace scattered messaging groups with structured attendance, circular, homework, and fee workflows.',
      bullets: [
        'Target Users: School principals, administrators, teachers, parents, and students.',
        'Core Modules: Daily attendance, official circulars, homework logs, fee ledgers, and report cards.',
        'Deployment Model: Role-based access and permissions configured around school policies.',
        'How to Start: Request a school portal consultation or Free SEO Audit for your admissions site.',
      ],
    },
    challenges: [
      'Attendance, circulars, homework and fee information may be shared across separate channels.',
      'Families may not have a consistent place to find school updates.',
      'Staff may need to update the same information in multiple systems.',
      'Different schools have different roles, approval practices and communication policies.',
    ],
    technologyApproach: [
      'Map staff, parent and student journeys before deciding which modules belong in scope.',
      'Plan role-based views and information access around school policies.',
      'Design responsive interfaces for everyday mobile use.',
      'Agree on data sources, migration and integrations before building.',
    ],
    solutions: [
      { label: 'Student Management Systems', description: 'Organize student records and agreed lifecycle workflows.' },
      { label: 'Parent-Student Portals', description: 'Share school information and updates through a dedicated portal.' },
      { label: 'Admission Management Systems', description: 'Structure prospective-family enquiry and application steps.' },
      { label: 'School Operations', description: 'Plan attendance, circular, homework and fee-information workflows.' },
    ],
    features: [
      'Student and class records',
      'Attendance and daily updates',
      'Circulars and homework information',
      'Parent and student access',
      'Fee and report-card information when included in scope',
    ],
    implementation: [...educationImplementation],
    beneficiaries: ['Schools', 'School groups', 'Education administrators', 'Parents and students using school portals'],
    projects: [
      { name: 'Parent-Student Portal for Schools', detail: 'Mobile-first school portal with attendance, circular, homework, and fee ledger interfaces across four dedicated views.', href: '/case-studies/parent-student-portal' },
    ],
    whyChoose:
      'Our school portal architecture replaces scattered WhatsApp broadcasts with dedicated, mobile-friendly parent and student dashboards tailored to your school’s roles and policies.',
    editorialLink: {
      href: '/blog/school-management-software-development-guide',
      label: 'Read our complete school management software development & architecture guide',
    },
    faqs: [
      { question: 'What can school management software include?', answer: 'A school platform may include student and class records, attendance, circulars, homework, parent-student access and selected fee or report-card workflows. Exact modules depend on school requirements.' },
      { question: 'Can parents and students use a portal?', answer: 'A parent-student portal can present agreed school information through a responsive interface. Roles, access and the information shared are defined by the school.' },
      { question: 'Can the system support admissions?', answer: 'Admissions workflows can be included or linked as a separate module, based on the school’s enquiry, application and review process.' },
      { question: 'Can school management software work with existing systems?', answer: 'Existing tools and data can be reviewed for integration or migration during discovery. Feasibility depends on access, data quality and available interfaces.' },
    ],
    ctaTitle: 'Request a school management software consultation',
  },
  'college-erp-software': {
    path: '/solutions/college-erp-software',
    title: 'College ERP Software for Colleges and Universities in India',
    sector: 'College ERP Software',
    target: 'Colleges and Universities',
    description:
      'Plan a college ERP around academic administration, student lifecycle and institutional reporting workflows, with modules scoped to the institution.',
    aiSummary: {
      title: 'College ERP Software Summary',
      summary:
        'Software Lab engineers modular college ERP platforms for higher-education institutions and universities in India. Systems connect academic administration, examination workflows, student lifecycles, NEP 2020 credit allocation, and NAAC documentation.',
      bullets: [
        'Target Institutions: Degree colleges, medical/pharmacy institutes, and multi-campus universities.',
        'Core Modules: Student lifecycle, academic administration, NEP 2020 credits, and NAAC reporting.',
        'Admissions Pairing: Connects seamlessly with fast 98/100 PageSpeed Next.js admissions websites.',
        'How to Start: Schedule an institutional ERP consultation or request a Free SEO Audit.',
      ],
    },
    challenges: [
      'Academic, examination and student records can be distributed across departments.',
      'Students and staff may need multiple systems to complete routine tasks.',
      'Institutional reporting requires consistent data definitions and ownership.',
      'Existing systems and regulatory obligations need careful assessment before integration or automation.',
    ],
    technologyApproach: [
      'Map academic and administrative workflows with the relevant institutional teams.',
      'Define module boundaries, data ownership, access roles and reporting requirements.',
      'Plan integrations and migration only after reviewing existing systems and data.',
      'Treat regulatory reporting needs as requirements for institutional review, not as an automatic compliance claim.',
    ],
    solutions: [
      { label: 'Student Lifecycle', description: 'Plan student records and agreed academic journey workflows.' },
      { label: 'Academic Administration', description: 'Coordinate selected course, program and departmental information.' },
      { label: 'Examination Workflows', description: 'Scope examination-related administrative processes and access.' },
      { label: 'Institutional Reporting', description: 'Define data and reports required by institutional teams.' },
    ],
    features: [
      'Student and academic records',
      'Course and program information',
      'Examination process requirements',
      'Role-based staff and student access',
      'Institutional reporting and data export needs',
    ],
    implementation: [...educationImplementation],
    beneficiaries: ['Colleges', 'Universities', 'Multi-campus education groups', 'Academic and administrative teams'],
    projects: [
      { name: 'College Portal for Universities', detail: 'Unified higher-education portal supporting NEP 2020 credit allocation, NAAC reporting, and student lifecycle workflows.', href: '/case-studies/college-portal' },
      { name: 'SIMS College', detail: 'Medical-college website and admissions experience achieving 98/100 PageSpeed.', href: '/case-studies/sims-college' },
    ],
    whyChoose:
      'We engineer modular college portals and institutional websites designed around academic administration, NEP 2020 credit tracking, NAAC documentation, and streamlined student admissions.',
    editorialLink: {
      href: '/blog/college-erp-software-development-company-guide',
      label: 'Read our engineering guide to choosing a college ERP software development company',
    },
    faqs: [
      { question: 'What modules can college ERP software include?', answer: 'Possible modules include student lifecycle, academic administration, course and program information, examination workflows, admissions and institutional reporting. Module scope is confirmed with the institution.' },
      { question: 'Can a college ERP support different programs or campuses?', answer: 'The requirements can be assessed during discovery, including program structures, roles, data ownership and campus-specific workflows. Architecture and scope depend on those details.' },
      { question: 'Does college ERP software guarantee regulatory compliance?', answer: 'No. Software can support defined records and reporting workflows, but the institution must confirm requirements and review outputs. No compliance outcome is guaranteed by implementation alone.' },
      { question: 'Can we replace or integrate with an existing college system?', answer: 'The existing system, data, interfaces and migration risks should be assessed first. The appropriate approach may be phased integration, migration or a replacement project.' },
    ],
    ctaTitle: 'Request a college ERP consultation',
  },
} satisfies Record<string, IndustrySolutionContent>;

export type IndustrySolutionSlug = keyof typeof industrySolutions;
