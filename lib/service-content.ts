export type ServiceFAQ = {
  question: string;
  answer: string;
};

export type ServiceContent = {
  path: `/services/${string}`;
  name: string;
  description: string;
  audience: string[];
  definition: string;
  problems: Array<{ problem: string; solution: string }>;
  solutions: string[];
  features: string[];
  technologies: string[];
  whyChoose: string;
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
      'The current production site is built with Next.js, React, TypeScript and Tailwind CSS. Existing portfolio material includes a college admissions experience and school portal interfaces; project-specific scope is confirmed before work begins.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Existing portfolio: college website and admissions experience.' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Existing portfolio: coaching and admissions portal.' },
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
    audience: ['Businesses with specialized workflows', 'Education providers managing complex operations', 'Teams replacing spreadsheet-based processes', 'Organizations connecting existing systems'],
    definition:
      'Custom software development is the process of specifying, designing, building and supporting software tailored to an organization’s users, workflows and requirements.',
    problems: [
      { problem: 'Repeated data entry across spreadsheets and tools.', solution: 'Map information flows and plan a system that reduces avoidable duplication.' },
      { problem: 'Standard products do not fit key approval or reporting steps.', solution: 'Design role-based workflows and reports to match agreed operational needs.' },
      { problem: 'Teams cannot see the status or ownership of work.', solution: 'Provide appropriate dashboards, status tracking and permissions.' },
    ],
    solutions: ['Internal operational portals', 'Workflow and approval software', 'Role-based dashboards', 'System integrations and reporting'],
    features: ['User roles and permissions', 'Workflow states and notifications', 'Searchable records', 'Reports and data exports', 'Integration planning'],
    technologies: [...provenStack, 'Web APIs'],
    whyChoose:
      'The Software Lab’s current portfolio includes custom school and college portal experiences. The team begins with workflows and requirements, then scopes an implementation using the verified web stack where it fits.',
    projects: [
      { name: 'College Portal for Universities', href: '/case-studies/college-portal', detail: 'Existing portfolio: academic and student portal concepts.' },
      { name: 'Parent-Student Portal for Schools', href: '/case-studies/parent-student-portal', detail: 'Existing portfolio: school communication and activity portal.' },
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
      'The existing work portfolio includes college and school portal projects, with education workflows such as admissions and student-facing information. ERP modules are scoped to the institution’s requirements rather than assumed in advance.',
    projects: [
      { name: 'College Portal for Universities', href: '/case-studies/college-portal', detail: 'Existing portfolio: college and university portal features.' },
      { name: 'Parent-Student Portal for Schools', href: '/case-studies/parent-student-portal', detail: 'Existing portfolio: school portal features.' },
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
      'The Software Lab’s current work includes enquiry and admissions journeys for education organizations. A CRM project can map those types of lead flows to a broader sales process after requirements are confirmed.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Existing portfolio: admissions inquiry pathways.' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Existing portfolio: registration and enquiry journey.' },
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
      'The current production codebase provides a verified Next.js, React, TypeScript and Tailwind foundation for web experiences. SaaS data isolation, billing and operational needs are separately designed and validated for each product.',
    projects: [
      { name: 'Custom portal work', href: '/work', detail: 'Review existing portal implementation examples in the portfolio.' },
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
    name: 'SEO Services',
    description:
      'Improve how people discover an organization through technical SEO, relevant page content and a clear measurement approach.',
    audience: ['Businesses seeking organic visibility', 'Education and healthcare organizations', 'Local service providers', 'Teams improving an existing website'],
    definition:
      'Search engine optimization (SEO) improves a website’s technical accessibility, content relevance and search experience so search engines can understand its pages and users can find useful information.',
    problems: [
      { problem: 'Important pages are hard for search engines or visitors to discover.', solution: 'Review site structure, internal links, indexation and page intent.' },
      { problem: 'Pages do not clearly answer audience questions.', solution: 'Align content and page structure with verified services and search intent.' },
      { problem: 'Teams report rankings without connecting them to business goals.', solution: 'Use a measurement plan that includes relevant organic traffic and qualified actions.' },
    ],
    solutions: ['Technical SEO review', 'On-page structure and metadata recommendations', 'Local search support', 'Content and internal-link recommendations', 'Organic performance measurement planning'],
    features: ['Crawl and indexation review', 'Canonical and metadata checks', 'Structured data review', 'Page experience checks', 'Search and conversion reporting recommendations'],
    technologies: [...provenStack, 'Google Analytics 4 and Google Tag Manager for measurement'],
    whyChoose:
      'The Software Lab’s current site has a Next.js technical SEO foundation, generated metadata and sitemap, and live GA4/GTM integrations. Recommendations can be grounded in the existing website and the organization’s goals.',
    projects: [
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Existing portfolio includes a college web and admissions experience.' },
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Existing portfolio includes an academy website and enquiry journey.' },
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
      'Plan and manage search-focused Google Ads campaigns with landing pages and lead tracking aligned to agreed business objectives.',
    audience: ['Businesses seeking paid search enquiries', 'Education providers promoting admissions', 'Healthcare organizations advertising services', 'Teams that need clearer lead attribution'],
    definition:
      'Google Ads management covers campaign planning, setup, ongoing review and optimization of paid placements across Google advertising inventory, based on agreed goals and budgets.',
    problems: [
      { problem: 'Campaign clicks do not clearly connect to enquiries.', solution: 'Define conversion actions and validate tracking before using results for decisions.' },
      { problem: 'Search traffic lands on pages that do not match the query.', solution: 'Align campaign intent, ad messaging and landing-page content.' },
      { problem: 'Budgets and targeting are not reviewed against lead quality.', solution: 'Agree on reporting and review qualified outcomes alongside campaign cost.' },
    ],
    solutions: ['Search campaign planning and management', 'Performance Max campaign scope where appropriate', 'Keyword and negative-keyword review', 'Landing-page alignment', 'Conversion measurement coordination'],
    features: ['Campaign and ad group structure', 'Search query review', 'Ad and landing-page alignment', 'Budget and performance reviews', 'Lead conversion tracking plan'],
    technologies: [...provenStack, 'Google Ads', 'Google Analytics 4 and Google Tag Manager'],
    whyChoose:
      'The current site includes GA4 and GTM integrations, while the existing service portfolio describes search and Performance Max campaign management. Campaign goals and tracking are scoped before optimization claims are made.',
    projects: [
      { name: 'Aspire Academy', href: '/case-studies/aspire-academy', detail: 'Existing portfolio includes an admissions enquiry journey.' },
      { name: 'SIMS College', href: '/case-studies/sims-college', detail: 'Existing portfolio includes a college admissions experience.' },
    ],
    costTimeline:
      'Management scope and fees depend on account complexity, campaign count, reporting needs and landing-page work. Media spend is separate from service fees and is set by the client. A schedule is agreed after account review.',
    faqs: [
      { question: 'Which Google Ads campaigns can you manage?', answer: 'Current service material describes Search and Performance Max campaigns. Campaign selection depends on the audience, objective, budget, available creative and measurement readiness.' },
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
      'The current production site already integrates GA4 and Google Tag Manager. The team can review existing implementation, document measurement requirements and validate configured events against agreed user actions.',
    projects: [
      { name: 'The Software Lab website', href: '/contact', detail: 'Current implementation includes GA4 and GTM integrations.' },
      { name: 'Admissions enquiry journeys', href: '/work', detail: 'Existing portfolio pages show education enquiry and registration paths.' },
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
