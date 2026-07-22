import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// Runs in Node.js — no browser APIs or JSX here.
// Manual sidebar: update this in the SAME change as any new doc/category.

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        'getting-started/overview',
        'getting-started/for-students',
        'getting-started/for-parents',
        'getting-started/for-teachers',
        'getting-started/for-admins',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: [
        'guides/courses-enrolment',
        'guides/lessons-progress',
        'guides/quizzes-certificates',
        'guides/booking-live-session',
        'guides/messaging-announcements',
        'guides/progress-achievements',
        'guides/reviews',
        'guides/blog',
      ],
    },
    'faq',
    'support',
  ],
};

export default sidebars;
