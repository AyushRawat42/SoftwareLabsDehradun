export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'nextjs-vs-wordpress-institutional-corporate-websites',
    title: 'Next.js vs WordPress for institutional and corporate websites',
    description:
      'A practical comparison of Next.js and WordPress focused on content needs, integrations, performance and ongoing ownership.',
    publishedAt: '2025-01-15',
    faqs: [
      { question: 'When is WordPress a good fit?', answer: 'WordPress can fit teams that value a familiar editorial workflow and need to publish or manage content regularly. The publishing requirements and maintenance needs should guide the decision.' },
      { question: 'When should a team consider Next.js?', answer: 'Next.js can be a fit for customized digital experiences and application-like features. Consider content editing, integrations, hosting and ongoing ownership alongside the framework.' },
      { question: 'Should the framework alone decide the choice?', answer: 'No. Compare the full operating model, including who publishes content, security, integrations, performance and long-term maintenance.' },
    ],
    sections: [
      {
        heading: 'Start with the people who will manage the site',
        paragraphs: [
          'The right platform depends on who publishes content, how often it changes and what controls the team needs. A familiar publishing workflow can matter as much as the technology behind the page.',
          'WordPress offers a mature editorial interface and a broad plugin ecosystem. Next.js offers a flexible application framework that can be paired with a content system chosen for the organization.',
        ],
      },
      {
        heading: 'Compare the full operating cost',
        paragraphs: [
          'Consider hosting, security updates, integrations, accessibility, performance and the time required to make routine changes. A platform should be evaluated over its full lifecycle, not only its launch.',
        ],
      },
      {
        heading: 'Choose for your requirements',
        paragraphs: [
          'For editorial teams that value a familiar CMS, WordPress may be a strong fit. For highly customized digital experiences and application-like features, Next.js may be a better foundation. Define the publishing and technical requirements before choosing.',
        ],
      },
    ],
  },
  {
    slug: 'double-inquiries-education-healthcare-google-ads-seo',
    title: 'Improving education and healthcare enquiries with SEO and Google Ads',
    description:
      'A guide to aligning search visibility, useful landing pages and enquiry measurement for education and healthcare organizations.',
    publishedAt: '2025-02-12',
    faqs: [
      { question: 'Why should landing pages match search intent?', answer: 'A relevant landing page helps visitors find information related to their search and understand the next step, instead of forcing every visitor through a generic homepage.' },
      { question: 'Which enquiry actions should be measured?', answer: 'Define meaningful actions such as a completed form or tracked call, then validate event collection and review lead quality alongside campaign cost.' },
      { question: 'Does SEO or advertising guarantee more enquiries?', answer: 'No. Results depend on the audience, offer, competition, budget and website experience. Measurement can inform improvements but cannot guarantee outcomes.' },
    ],
    sections: [
      {
        heading: 'Make the next step easy to understand',
        paragraphs: [
          'Prospective students and patients need clear, trustworthy information before they enquire. Keep program, service, eligibility and contact information easy to find on mobile and desktop.',
        ],
      },
      {
        heading: 'Connect search intent to relevant pages',
        paragraphs: [
          'Organic content and paid campaigns work best when a visitor lands on a page that directly addresses their question. Avoid sending every searcher to a generic homepage.',
        ],
      },
      {
        heading: 'Measure completed enquiries',
        paragraphs: [
          'Track meaningful form submissions and calls, test that events fire correctly and review lead quality alongside campaign cost. This gives teams a more useful basis for improving campaigns.',
        ],
      },
    ],
  },
  {
    slug: 'ga4-gtm-conversion-tracking-for-b2b-lead-generation',
    title: 'GA4 and GTM conversion tracking for B2B lead generation',
    description:
      'Learn how to plan, implement and validate conversion events in Google Analytics 4 and Google Tag Manager.',
    publishedAt: '2025-03-10',
    faqs: [
      { question: 'What should count as a conversion?', answer: 'Agree on actions that represent meaningful intent, such as a confirmed enquiry form submission or a tracked call, before configuring analytics.' },
      { question: 'How do GA4 and GTM work together?', answer: 'Google Tag Manager manages tags and triggers, while Google Analytics 4 receives configured events for reporting. Test the implementation before relying on reports.' },
      { question: 'How can duplicate conversion events be avoided?', answer: 'Review event triggers, document event definitions and test the user journey to ensure one intended action does not fire duplicate events.' },
    ],
    sections: [
      {
        heading: 'Write down what counts as a conversion',
        paragraphs: [
          'Agree on the actions that represent genuine intent, such as a completed enquiry form or a tracked call. A short measurement plan prevents teams from counting incidental clicks as leads.',
        ],
      },
      {
        heading: 'Configure and validate events',
        paragraphs: [
          'Use Google Tag Manager to manage tags and GA4 to analyze the resulting events. Test each action in preview and debug tools before relying on it in reports.',
        ],
      },
      {
        heading: 'Keep reporting useful',
        paragraphs: [
          'Document event names and parameters, check for duplicates and review conversions against actual lead outcomes. Consistent definitions make reporting easier to interpret.',
        ],
      },
    ],
  },
];
