export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceContent = {
  path: `/services/${string}`;
  name: string;
  description: string;
  directAnswer?: string;
  aiSummary: {
    title: string;
    summary: string;
    bullets: string[];
  };
  audience: string[];
  definition: string;
  problems: Array<{ problem: string; solution: string }>;
  solutions: string[];
  features: string[];
  technologies: string[];
  whyChoose: string;
  editorialLink?: {
    href: string;
    label: string;
  };
  projects: Array<{ name: string; href: string; detail: string }>;
  costTimeline: string;
  faqs: ServiceFAQ[];
  related: Array<{ href: string; label: string }>;
};

const provenStack = ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'];

export const services = {
  'web-development': {
    path: '/services/web-development',
    name: 'Web Development',
    description:
      'Plan and build responsive websites and web applications for organizations that need clear customer journeys, maintainable software and a strong technical foundation.',
    aiSummary: {
      title: 'Web Development Summary',
      summary:
        'Software Lab builds custom Next.js, React, and TypeScript websites for colleges, clinics, and businesses in Dehradun and across India. Every build focuses on sub-second mobile Core Web Vitals, clean technical SEO, and clear lead-capture pathways.',
      bullets: [
        'Target Clients: Colleges, healthcare clinics, coaching academies, and B2B service brands.',
        'Core Deliverables: Custom Next.js frontend, WebP speed optimization, JSON-LD schema, and 301 redirect mapping.',
        'Verified Proof: SIMS College achieved 98/100 PageSpeed and Aspire Academy achieved 97/100 mobile speed.',
        'How to Start: Request a Free SEO Audit or fixed-scope migration review.',
      ],
    },
    audience: ['Businesses and professional services', 'Schools, colleges and universities', 'Healthcare organizations', 'Teams building portals or web products'],
    definition:
      'Web development is the design and implementation of websites and browser-based applications, including their content structure, user interface, integrations and technical foundations.',
    problems: [
      { problem: 'Visitors struggle to find information or contact the organization.', solution: 'Organize content around user needs and provide clear, accessible next steps.' },
      { problem: 'A site is difficult to use on mobile or maintain over time.', solution: 'Build responsive interfaces and a codebase suited to the project’s actual requirements.' },
      { problem: 'Marketing pages and operational tools are disconnected.', solution: 'Plan web experiences and integrations as part of the wider customer or staff journey.' },
    ],
    solutions: ['Corporate and institutional websites', 'Campaign and landing pages', 'Portals and dashboards', 'Web application frontends and API integrations'],
    features: ['Responsive page layouts', 'Accessible navigation and forms', 'Content and enquiry journeys', 'Technical SEO foundations', 'Analytics-ready events and integrations'],
    technologies: [...provenStack, 'Next.js App Router'],
    whyChoose:
      'Software Lab engineers production platforms using Next.js, React, TypeScript, and Tailwind CSS—including high-speed institutional websites and interactive admissions experiences—with project-specific scope confirmed before work begins.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Custom Next.js college website and admissions experience (98/100 PageSpeed).' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Mobile-first coaching and admissions portal (97/100 mobile speed).' },
    ],
    costTimeline:
      'There is no fixed price or delivery duration that fits every website. Cost and timeline depend on page count, content, design requirements, integrations, accessibility and review cycles. The team scopes these factors and provides a project-specific proposal.',
    faqs: [
      { question: 'What types of websites can you develop?', answer: 'The team can scope corporate and institutional websites, campaign landing pages, education portals, dashboards and custom web applications. The right structure depends on the audience and required workflows.' },
      { question: 'How much does website development cost?', answer: 'Pricing is quote-based. It depends on content and page count, design requirements, integrations, custom functionality and delivery scope. Share the requirements to receive a scoped estimate.' },
      { question: 'Which technologies do you use for web development?', answer: 'The existing production platform uses Next.js, React, TypeScript and Tailwind CSS. The exact stack for a new project is selected after reviewing its functional and operational requirements.' },
      { question: 'How do you develop a website?', answer: 'Work moves through discovery, planning, design, development, testing and deployment. The scope, responsibilities and review points are agreed with the client before implementation.' },
    ],
    related: [
      { href: '/services/custom-software-development', label: 'Custom Software Development' },
      { href: '/services/analytics-conversion-tracking', label: 'Analytics & Conversion Tracking' },
      { href: '/services/seo-services', label: 'SEO Services' },
    ],
  },
  'custom-software-development': {
    path: '/services/custom-software-development',
    name: 'Custom Software Development',
    description:
      'Build software around the organization’s real processes when disconnected tools, manual work or off-the-shelf limitations get in the way.',
    aiSummary: {
      title: 'Custom Software Summary',
      summary:
        'Software Lab designs and engineers bespoke web software, Hotel Property Management Systems (PMS), and internal operational portals for businesses and institutions replacing manual spreadsheets. Every system is scoped around real staff roles, approvals, and reporting workflows.',
      bullets: [
        'Target Clients: Hospitality operators, educational institutions, and growing B2B organizations.',
        'Core Deliverables: Role-based portals, automated approvals, API integrations, and searchable records.',
        'Technical Stack: Next.js, React, TypeScript, Tailwind CSS, and REST/Web APIs.',
        'How to Start: Share workflow requirements for a scoped proposal or start with a Free SEO Audit.',
      ],
    },
    audience: ['Businesses with specialized workflows', 'Education providers managing complex operations', 'Teams replacing spreadsheet-based processes', 'Organizations connecting existing systems'],
    definition:
      'Custom software development is the process of specifying, designing, building and supporting software tailored to an organization’s users, workflows and requirements.',
    problems: [
      { problem: 'Repeated data entry across spreadsheets and tools.', solution: 'Map information flows and plan a system that reduces avoidable duplication.' },
      { problem: 'Standard products do not fit key approval or reporting steps.', solution: 'Design role-based workflows and reports to match agreed operational needs.' },
      { problem: 'Teams cannot see the status or ownership of work.', solution: 'Provide appropriate dashboards, status tracking and permissions.' },
    ],
    solutions: ['Internal operational portals', 'Hotel PMS & hospitality systems', 'Multi-tenant SaaS platforms', 'Workflow, approval & API integrations'],
    features: ['User roles and permissions', 'Workflow states and notifications', 'Searchable records', 'Reports and data exports', 'Integration planning'],
    technologies: [...provenStack, 'Web APIs'],
    whyChoose:
      'Software Lab builds custom school and college ERP portals, Hotel Property Management Systems (PMS), and multi-tenant SaaS applications. We start by mapping your workflows and requirements, then engineer a clean system using our verified TypeScript and Next.js stack.',
    projects: [
      { name: 'College Portal for Universities', href: '/case-studies/college-portal', detail: 'Unified higher-education academic, NEP 2020, NAAC, and student portal workflows.' },
      { name: 'Parent-Student Portal for Schools', href: '/case-studies/parent-student-portal', detail: 'Mobile-first school communication, attendance, homework, and fee portal.' },
    ],
    costTimeline:
      'Custom software is scoped and quoted after requirements discovery. Cost and timeline vary with the number of workflows, user roles, data migration, integrations, security needs and delivery phases.',
    faqs: [
      { question: 'What problems can custom software solve?', answer: 'It can address repeated manual work, disconnected data, process steps that do not fit standard products, and limited visibility into task status. Discovery is used to confirm whether software is the right solution.' },
      { question: 'How is custom software developed?', answer: 'The team maps users, workflows and requirements, plans a solution, designs key interactions, builds the agreed scope, tests it with stakeholders and prepares deployment. Scope and review milestones are project-specific.' },
      { question: 'Can custom software connect to our existing tools?', answer: 'Integrations can be evaluated during discovery. Feasibility depends on the other system’s interfaces, access, data quality and security requirements.' },
      { question: 'How much does a custom software project cost?', answer: 'Pricing is quote-based because workflows, integrations and delivery scope differ. A proposal follows an initial discussion and requirements review.' },
    ],
    related: [
      { href: '/services/erp-development', label: 'ERP Development' },
      { href: '/services/crm-development', label: 'CRM Development' },
      { href: '/services/saas-development', label: 'SaaS Development' },
    ],
  },
  'erp-development': {
    path: '/services/erp-development',
    name: 'ERP Development',
    description:
      'Plan ERP software that connects core organizational records and processes, with modules selected to fit the institution or business.',
    directAnswer:
      'Software Lab builds custom ERP software for colleges, schools, and growing businesses across India—unifying admissions, student records, fee ledgers, attendance, and institutional reporting into one role-based web portal. Engineered with Next.js, TypeScript, and PostgreSQL, every modular ERP rollout is phased around your real team workflows instead of rigid templates.',
    aiSummary: {
      title: 'ERP Development Summary',
      summary:
        'Software Lab builds modular ERP platforms for schools, colleges, universities, and growing businesses across India. Systems unify admissions, student records, attendance, fee ledgers, and institutional reporting into one role-based web portal.',
      bullets: [
        'Target Clients: Schools, higher-education colleges, universities, and multi-team businesses.',
        'Core Deliverables: Admissions, attendance, fee management, academic tracking, and exportable reports.',
        'Deployed Architecture: University ERP supporting NEP 2020/NAAC workflows and K-12 parent-student portals.',
        'How to Start: Book an ERP scoping call or request a Free SEO Audit for your admissions portal.',
      ],
    },
    audience: ['Schools and colleges', 'Universities and education groups', 'Growing businesses', 'Organizations consolidating operational data'],
    definition:
      'ERP development brings selected operational functions into a coordinated system with shared records, permissions and reporting.',
    problems: [
      { problem: 'Departments maintain separate records and reports.', solution: 'Define shared data and module boundaries before connecting operational workflows.' },
      { problem: 'Routine approvals and updates depend on manual follow-up.', solution: 'Model roles, workflow states and notifications around agreed processes.' },
      { problem: 'Existing software is difficult to adapt to institutional needs.', solution: 'Compare ready-made products with custom modules and integrations before choosing.' },
    ],
    solutions: ['Student and academic administration', 'Admissions and enrollment workflows', 'Fees and finance process support', 'Staff, attendance and reporting modules', 'Custom operational ERP modules'],
    features: ['Role-based access', 'Centralized records', 'Workflow and approval status', 'Operational dashboards', 'Reports and export requirements'],
    technologies: [...provenStack, 'Web APIs'],
    whyChoose:
      'We build connected operational systems for admissions, fees, attendance, sales pipelines, and institutional reporting. Every ERP module is scoped around your institution or business workflows rather than forcing rigid off-the-shelf templates.',
    editorialLink: {
      href: '/blog/college-erp-software-development-company-guide',
      label: 'Read our engineering guide to choosing a college ERP software development company',
    },
    projects: [
      { name: 'College Portal for Universities', href: '/case-studies/college-portal', detail: 'College and university ERP portal with NEP 2020 and NAAC workflows.' },
      { name: 'Parent-Student Portal for Schools', href: '/case-studies/parent-student-portal', detail: 'School ERP and parent-student operational portal.' },
    ],
    costTimeline:
      'ERP projects are quote-based and phased according to modules, users, data migration, integrations, reporting and rollout requirements. A timeline is agreed after workflows and priorities are reviewed.',
    faqs: [
      { question: 'Which modules can an ERP include?', answer: 'Possible modules include admissions, student records, academic administration, attendance, fees, staff workflows and reporting. The required modules are determined during discovery.' },
      { question: 'Who needs ERP software?', answer: 'ERP may help schools, colleges, universities and businesses that need coordinated workflows and shared operational records across teams. The need should be confirmed against existing processes.' },
      { question: 'Should we choose custom ERP or ready-made software?', answer: 'Ready-made software can fit standard workflows and may be quicker to adopt. Custom ERP is worth evaluating when important requirements cannot be met through configuration or supported integrations. Compare fit, ownership, cost and change needs before deciding.' },
      { question: 'Can ERP implementation be phased?', answer: 'Yes. Scope can be organized into modules or milestones, subject to agreed data dependencies, integrations and rollout requirements.' },
    ],
    related: [
      { href: '/solutions/college-erp-software', label: 'College ERP Software' },
      { href: '/solutions/school-management-software', label: 'School Management Software' },
      { href: '/services/custom-software-development', label: 'Custom Software Development' },
    ],
  },
  'crm-development': {
    path: '/services/crm-development',
    name: 'CRM Development',
    description:
      'Organize leads, customer records and sales follow-up with CRM workflows designed for the team’s actual enquiry and relationship process.',
    aiSummary: {
      title: 'CRM Development Summary',
      summary:
        'Software Lab builds custom CRM systems for admissions desks, sales teams, and service businesses whose enquiries arrive across web forms, phone calls, and WhatsApp. Every pipeline maps lead ownership, follow-up stages, and source attribution.',
      bullets: [
        'Target Clients: College admissions teams, coaching academies, clinics, and B2B sales teams.',
        'Core Deliverables: Lead intake pipelines, WhatsApp routing, follow-up tasks, and source reporting.',
        'Proven Patterns: Powers structured counselor inquiry routing for SIMS College and Aspire Academy.',
        'How to Start: Request a custom CRM scope review or start with a Free SEO Audit.',
      ],
    },
    audience: ['Sales and service teams', 'Education admissions teams', 'Small and medium businesses', 'Organizations tracking enquiries across channels'],
    definition:
      'CRM development creates or adapts software for managing lead and customer records, communications, follow-up tasks and sales or service pipeline stages.',
    problems: [
      { problem: 'Enquiries are scattered across forms, inboxes and spreadsheets.', solution: 'Define a central record and an agreed process for assigning and reviewing new leads.' },
      { problem: 'Follow-up ownership and next actions are unclear.', solution: 'Use pipeline stages, tasks and reminders that reflect the organization’s sales cycle.' },
      { problem: 'Managers lack a consistent view of pipeline status.', solution: 'Plan reports around meaningful stages and data the team reliably records.' },
    ],
    solutions: ['Lead intake and assignment', 'Customer and organization records', 'Sales pipeline and follow-up tasks', 'Enquiry-source and status reporting'],
    features: ['Lead and contact records', 'Custom pipeline stages', 'Task and follow-up tracking', 'Role-based access', 'Source and outcome reporting'],
    technologies: [...provenStack, 'Web APIs'],
    whyChoose:
      'Our engineering work includes structured admissions and enquiry pipelines for colleges and coaching academies. We apply those same lead-capture principles to custom CRM workflows tailored to your sales team.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Structured admissions inquiry pathways and counselor routing.' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Mobile registration and WhatsApp enquiry journey.' },
    ],
    costTimeline:
      'CRM pricing and delivery time depend on user roles, pipeline complexity, data imports, integrations and reporting. The team confirms scope and delivery phases after reviewing the sales or enquiry process.',
    faqs: [
      { question: 'How does a CRM manage leads?', answer: 'A CRM can capture lead details, record source and status, assign an owner, track next actions and support review of the pipeline. Fields and stages should reflect the team’s process.' },
      { question: 'How does CRM help manage customers and sales?', answer: 'It keeps customer and interaction records together with opportunities, follow-up tasks and pipeline stages, helping a team understand relationship history and pending work.' },
      { question: 'Can CRM track leads from our website?', answer: 'Website form integration can be assessed during discovery. It depends on the form, CRM interfaces, consent requirements and data fields involved.' },
      { question: 'Can the CRM pipeline be customized?', answer: 'Pipeline stages and fields can be scoped to the organization’s sales or admissions lifecycle, with reporting aligned to those definitions.' },
    ],
    related: [
      { href: '/services/custom-software-development', label: 'Custom Software Development' },
      { href: '/services/analytics-conversion-tracking', label: 'Analytics & Conversion Tracking' },
      { href: '/services/erp-development', label: 'ERP Development' },
    ],
  },
  'saas-development': {
    path: '/services/saas-development',
    name: 'SaaS Development',
    description:
      'Design and build subscription software for organizations that plan to deliver a web product to multiple customer accounts.',
    aiSummary: {
      title: 'SaaS Development Summary',
      summary:
        'Software Lab architects and builds multi-tenant SaaS web applications for founders and businesses turning internal tools into subscription software. Projects start with MVP scoping, tenant data isolation, and role-based access control.',
      bullets: [
        'Target Clients: SaaS founders, B2B product teams, and organizations productizing internal portals.',
        'Core Deliverables: Multi-tenant auth, subscription entitlement workflows, admin dashboards, and APIs.',
        'Technical Stack: Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL-backed APIs.',
        'How to Start: Scope your first testable MVP release or request a Free SEO Audit.',
      ],
    },
    audience: ['Founders validating a software product', 'Businesses productizing internal tools', 'Teams planning a subscription web application', 'Organizations needing a hosted customer portal'],
    definition:
      'Software as a Service (SaaS) is software accessed as a hosted service, typically through a browser, with product operation and customer access managed by the provider.',
    problems: [
      { problem: 'An idea has not been reduced to a testable first release.', solution: 'Prioritize user needs and define a smaller, reviewable product scope.' },
      { problem: 'Customer accounts need appropriate data boundaries.', solution: 'Plan tenant identity, authorization and data access as core architecture requirements.' },
      { problem: 'Subscription plans and access rules are not defined.', solution: 'Map plan entitlements, account lifecycle and billing requirements before implementation.' },
    ],
    solutions: ['SaaS product discovery and MVP scoping', 'Customer and tenant account workflows', 'Subscription entitlement planning', 'Admin consoles and usage views'],
    features: ['Account registration and onboarding', 'Tenant-aware access model', 'Plan and entitlement rules', 'Administrative views', 'Subscription or billing integration planning'],
    technologies: [...provenStack, 'Web APIs'],
    whyChoose:
      'We engineer multi-tenant SaaS products on a proven Next.js, React, TypeScript, and Tailwind CSS foundation—designing tenant isolation, subscription billing, and role-based access cleanly from day one.',
    projects: [
      { name: 'Custom portal work', href: '/work', detail: 'Review deployed portal and institutional system builds in our portfolio.' },
      { name: 'Discuss a product idea', href: '/contact', detail: 'Share product goals and requirements for an initial scope discussion.' },
    ],
    costTimeline:
      'SaaS scope depends on the product surface, tenant isolation model, user roles, integrations, billing requirements and operational needs. Cost and launch phases are estimated after discovery; no generic fixed duration is assumed.',
    faqs: [
      { question: 'How does SaaS software work?', answer: 'A provider operates a hosted application that customers access over the internet. The product manages accounts, permissions, data access, updates and any subscription entitlements.' },
      { question: 'What is multi-tenancy?', answer: 'Multi-tenancy is an architecture where one application serves multiple customer organizations, called tenants. The system must enforce clear authorization and data isolation between tenants.' },
      { question: 'How are SaaS subscriptions managed?', answer: 'Subscription management typically connects customer plans to account status and feature entitlements, with billing events handled through an agreed payment or billing provider. The provider and lifecycle rules are defined during scoping.' },
      { question: 'Can you help plan an MVP?', answer: 'Yes. Product discovery can identify the core users, problem, essential workflows and a focused initial release before a larger roadmap is committed.' },
    ],
    related: [
      { href: '/services/custom-software-development', label: 'Custom Software Development' },
      { href: '/services/web-development', label: 'Web Development' },
      { href: '/services/analytics-conversion-tracking', label: 'Analytics & Conversion Tracking' },
    ],
  },
  'seo-services': {
    path: '/services/seo-services',
    name: 'SEO & AI Search (AEO) Services',
    description:
      'Dominate traditional Google Search, Maps, and AI answer engines (ChatGPT, Perplexity, Google AI Overviews) with technical SEO, Answer Engine Optimization (AEO), and local search strategy.',
    aiSummary: {
      title: 'SEO & AEO Services Summary',
      summary:
        'Software Lab provides dedicated SEO and Answer Engine Optimization (AEO) services for colleges, clinics, academies, and businesses in Dehradun and across India. We optimize technical crawlability, Google Business Profiles, and JSON-LD entities so search engines and AI assistants recommend your brand.',
      bullets: [
        'Core Deliverables: AEO entity structuring, Google Maps Top 3 optimization, and buyer-intent content.',
        'Verified SIMS College Proof: 252K+ organic impressions, 2,776 clicks, and Avg. Position 2.3 in 6 months.',
        'Verified Aspire Academy Proof: 20+ direct Google calls and 20+ website enquiries.',
        'How to Start: Request a Free SEO Audit—no 12-month lock-in contracts.',
      ],
    },
    audience: ['Dehradun colleges, clinics and academies', 'Businesses seeking organic local leads', 'Education and healthcare organizations', 'Teams improving an existing website'],
    definition:
      'Search Engine Optimization (SEO) and Answer Engine Optimization (AEO) improve your website’s technical structure, entity authority, and local signals so both search engines and AI assistants recommend your brand.',
    problems: [
      { problem: 'Important pages are hard for search engines or AI models to understand.', solution: 'Implement clean semantic hierarchy, JSON-LD schema, internal linking, and indexation fixes.' },
      { problem: 'Pages do not directly answer buyer-intent local questions.', solution: 'Build conversion-focused service and course pages aligned with local search and AI prompts.' },
      { problem: 'Teams report rankings without connecting them to inquiries.', solution: 'Measure organic traffic alongside phone calls, WhatsApp clicks, and lead form submissions.' },
    ],
    solutions: ['Answer Engine Optimization (AEO)', 'Local SEO & Google Business Profile optimization', 'Technical SEO & schema architecture', 'High-converting organic landing pages', 'Calls, forms and WhatsApp attribution'],
    features: ['Crawl and indexation optimization', 'Canonical and metadata tuning', 'Organization, LocalBusiness & Service JSON-LD', 'Core Web Vitals performance', 'AI citation & local pack tracking'],
    technologies: [...provenStack, 'Google Analytics 4 and Google Tag Manager for measurement'],
    whyChoose:
      'The Software Lab combines Next.js technical SEO engineering with Answer Engine Optimization (AEO) and Google Business Profile strategy—grounded in clean GA4/GTM conversion measurement.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'High-speed Next.js web architecture and admissions SEO foundation.' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Local coaching academy website and enquiry journey.' },
    ],
    costTimeline:
      'SEO engagement cost and duration depend on the site size, technical condition, competition, content needs and reporting scope. SEO changes are evaluated over time; no ranking or traffic outcome is guaranteed.',
    faqs: [
      { question: 'How does SEO work?', answer: 'SEO combines technical accessibility, relevant and useful page content, clear internal structure and measurement. Search engines decide rankings; work can improve a site’s eligibility and usefulness but cannot guarantee positions.' },
      { question: 'What activities are included in SEO services?', answer: 'Scope may include technical checks, indexation and canonical review, on-page improvements, local search considerations, structured data and content recommendations. Deliverables are agreed after reviewing the site.' },
      { question: 'How is SEO performance measured?', answer: 'Measurement can include indexation health, organic impressions and clicks, relevant landing-page engagement and qualified conversions. Reporting goals should be defined before work starts.' },
      { question: 'How long does SEO take to show results?', answer: 'Timing depends on the site, competition, changes made and search engine processing. SEO is ongoing work, and no specific ranking timeframe can be promised.' },
    ],
    related: [
      { href: '/services/google-ads-management', label: 'Google Ads Management' },
      { href: '/services/analytics-conversion-tracking', label: 'Analytics & Conversion Tracking' },
      { href: '/services/web-development', label: 'Web Development' },
    ],
  },
  'google-ads-management': {
    path: '/services/google-ads-management',
    name: 'Google Ads Management',
    description:
      'Flat monthly Google Ads and Performance Max retainers focused on qualified local and pan-India inquiries—with aligned landing pages, zero percentage-of-spend markup, and verified lead tracking.',
    aiSummary: {
      title: 'Google Ads Management Summary',
      summary:
        'Software Lab manages Google Search and Performance Max campaigns on flat monthly retainers for colleges, clinics, and businesses. Unlike percentage-of-spend agencies, 100% of your media budget goes directly to Google while we align ads with fast landing pages and verified lead tracking.',
      bullets: [
        'Target Clients: Institutions and local businesses seeking immediate qualified search inquiries.',
        'Core Deliverables: Search & PMax campaign management, negative-keyword hygiene, and Enhanced Conversions.',
        'Pricing Model: Transparent flat monthly fee with zero percentage-of-ad-spend commission.',
        'How to Start: Request a Free SEO Audit or 15-minute Google Ads review.',
      ],
    },
    audience: ['Businesses seeking immediate paid search enquiries', 'Education providers promoting admissions', 'Healthcare organizations advertising services', 'Teams that need clearer lead attribution'],
    definition:
      'Google Ads management covers campaign planning, Search and Performance Max execution, negative-keyword hygiene, landing-page alignment, and validated conversion tracking tied to calls, WhatsApp, and form leads.',
    problems: [
      { problem: 'Campaign clicks do not clearly connect to enquiries.', solution: 'Implement GA4, GTM, and Enhanced Conversions so every form, call, and WhatsApp lead is verified.' },
      { problem: 'Search traffic lands on slow or mismatched pages.', solution: 'Align ad groups with fast, intent-matched Next.js landing pages.' },
      { problem: 'Percentage-of-spend retainers incentivize wasted budget.', solution: 'Work on a transparent flat monthly fee with zero ad-spend markup—100% of your media budget goes to Google.' },
    ],
    solutions: ['Google Search campaign management', 'Performance Max campaign management', 'Negative-keyword & search-term hygiene', 'High-intent landing-page alignment', 'GA4, GTM & Enhanced Conversions tracking'],
    features: ['Campaign and ad group structure', 'Search query & negative-keyword optimization', 'Ad copy and landing-page alignment', 'Flat monthly retainer (no % ad-spend cut)', 'Lead conversion tracking and quality reporting'],
    technologies: [...provenStack, 'Google Ads', 'Google Analytics 4 and Google Tag Manager'],
    whyChoose:
      'We pair Google Search and Performance Max retainers with fast Next.js landing pages and server-side conversion tracking—charging a flat monthly fee instead of taking a percentage cut of your media budget.',
    editorialLink: {
      href: '/blog/google-ads-management-company-guide',
      label: 'Read our engineering-led guide on how to choose a Google Ads management company',
    },
    projects: [
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Mobile-first admissions portal with direct WhatsApp enquiry routing.' },
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'High-speed admissions website paired with structured search campaigns.' },
    ],
    costTimeline:
      'We operate on transparent flat monthly management retainers rather than percentage-of-spend markups. Fees depend on campaign scope and landing-page needs, while media spend is paid directly by you to Google.',
    faqs: [
      { question: 'Which Google Ads campaigns can you manage?', answer: 'We manage Google Search and Performance Max campaigns tailored to your audience, geographic targeting, budget, and conversion readiness.' },
      { question: 'How are leads tracked from Google Ads?', answer: 'The team can define lead actions such as a completed form or tracked call, configure suitable GA4/GTM events or conversion measurement, and validate that the events fire as intended. Consent and platform requirements must be considered.' },
      { question: 'Is advertising spend included in management fees?', answer: 'No. Media spend is separate from management or implementation fees and is agreed with the client.' },
      { question: 'Can you guarantee a number of leads or a cost per lead?', answer: 'No. Results depend on the market, budget, offer, landing page, competition and other factors. Campaigns can be monitored and adjusted against agreed measurements, but outcomes are not guaranteed.' },
    ],
    related: [
      { href: '/services/seo-services', label: 'SEO Services' },
      { href: '/services/analytics-conversion-tracking', label: 'Analytics & Conversion Tracking' },
      { href: '/services/web-development', label: 'Web Development' },
    ],
  },
  'analytics-conversion-tracking': {
    path: '/services/analytics-conversion-tracking',
    name: 'Analytics & Conversion Tracking',
    description:
      'Implement and validate analytics events that help teams understand how visitors use a site and which actions support their goals.',
    aiSummary: {
      title: 'Analytics & Tracking Summary',
      summary:
        'Software Lab implements and audits GA4 key events, Google Tag Manager dataLayers, and deduplicated Meta Pixel / Conversions API tracking for businesses and educational institutions. Every confirmed form, phone call, and WhatsApp tap is verified in debug diagnostics.',
      bullets: [
        'Target Clients: Marketing teams, ad buyers, colleges, and clinics running paid or organic campaigns.',
        'Core Deliverables: GTM event contracts, GA4 key events, tel:/WhatsApp click tracking, and QA docs.',
        'Attribution Focus: Prevents duplicate counts and tracks confirmed HTTP 200 form submissions.',
        'How to Start: Book a tracking diagnostic or request a Free SEO Audit.',
      ],
    },
    audience: ['Marketing and growth teams', 'Businesses running paid campaigns', 'Education providers tracking admissions enquiries', 'Organizations checking existing analytics'],
    definition:
      'Analytics and conversion tracking defines, implements and tests measurement events so interactions such as enquiries can be interpreted consistently in analytics and advertising platforms.',
    problems: [
      { problem: 'Key events are missing, duplicated or unclear.', solution: 'Document event definitions and test implementation before relying on reports.' },
      { problem: 'Campaign platforms and analytics report different outcomes.', solution: 'Review event sources, attribution settings, consent behavior and conversion definitions.' },
      { problem: 'Teams cannot tell whether a form or call became a lead.', solution: 'Design measurement around validated form completions or call actions, with privacy and consent requirements considered.' },
    ],
    solutions: ['GA4 event and key-event planning', 'Google Tag Manager configuration', 'Meta Pixel event review', 'Form and call conversion measurement', 'Tracking QA and documentation'],
    features: ['Event naming and parameter plan', 'GTM tag and trigger setup', 'GA4 event validation', 'Pixel event and deduplication review where applicable', 'Consent-aware measurement checks'],
    technologies: [...provenStack, 'Google Analytics 4', 'Google Tag Manager', 'Meta Pixel'],
    whyChoose:
      'Every project we ship uses clean Google Tag Manager dataLayers, GA4 key events, and deduplicated Meta Conversions API (CAPI) setups—validated in debug diagnostics so every call, WhatsApp click, and form lead is accounted for.',
    editorialLink: {
      href: '/blog/conversion-tracking-services-india-guide',
      label: 'Read our technical guide to conversion tracking services in India (GA4, GTM, Meta CAPI & audit checklist)',
    },
    projects: [
      { name: 'The Software Lab platform', href: '/contact', detail: 'Live GA4 and Google Tag Manager conversion architecture.' },
      { name: 'Admissions enquiry journeys', href: '/work', detail: 'Education enquiry and registration funnels wired for full-funnel attribution.' },
    ],
    costTimeline:
      'Scope depends on the number of properties, events, forms, domains, advertising pixels, consent requirements and QA needs. A short implementation can be scoped separately from a broader measurement redesign.',
    faqs: [
      { question: 'How are GA4 and GTM implemented?', answer: 'First define the actions and event data to measure. Configure tags, triggers and variables in GTM, send the intended events to GA4, then test in preview and debug views before relying on reports.' },
      { question: 'How are Meta Pixels implemented?', answer: 'Pixel events are mapped to relevant user actions, configured using an agreed implementation method and tested. If browser and server events are both used, event deduplication and consent requirements must be reviewed.' },
      { question: 'How do you track conversions?', answer: 'Define what counts as a conversion, such as a confirmed form submission or tracked call. Implement the corresponding event, validate it in platform diagnostics and document known limitations.' },
      { question: 'Can you repair existing tracking?', answer: 'Yes. An audit can review current tags, events, duplicate firing, consent behavior and reporting definitions before recommending changes.' },
    ],
    related: [
      { href: '/services/google-ads-management', label: 'Google Ads Management' },
      { href: '/services/seo-services', label: 'SEO Services' },
      { href: '/services/web-development', label: 'Web Development' },
    ],
  },
} satisfies Record<string, ServiceContent>;

export type ServiceSlug = keyof typeof services;
