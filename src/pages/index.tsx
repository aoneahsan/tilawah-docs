import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const APP_URL = 'https://tilawah.aoneahsan.com';

type Card = {
  title: string;
  body: string;
  to: string;
};

const cards: Card[] = [
  {
    title: 'For students',
    body: 'Browse teachers, enrol in courses, watch lessons, take quizzes, and book live recitation.',
    to: '/docs/getting-started/for-students',
  },
  {
    title: 'For parents',
    body: 'Add child profiles (ages 5–12) and follow each child’s progress from one account.',
    to: '/docs/getting-started/for-parents',
  },
  {
    title: 'For teachers',
    body: 'Publish Tajweed & Tafseer courses, set your availability, and run one-on-one sessions.',
    to: '/docs/getting-started/for-teachers',
  },
  {
    title: 'For admins',
    body: 'Approve accounts and oversee teachers, students, courses, and sessions platform-wide.',
    to: '/docs/getting-started/for-admins',
  },
];

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--tilawah', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--accent button--lg"
            to="/docs/getting-started/overview">
            Read the docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            href={APP_URL}>
            Open the app
          </Link>
        </div>
      </div>
    </header>
  );
}

function HomepageCards() {
  return (
    <section className={styles.cardsSection}>
      <div className="container">
        <div className="row">
          {cards.map((card) => (
            <div key={card.title} className="col col--3">
              <Link className={styles.card} to={card.to}>
                <Heading as="h3">{card.title}</Heading>
                <p>{card.body}</p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Documentation"
      description="How to use Tilawah — a free, mobile-first Quran-learning app with recorded Tajweed & Tafseer lessons and live one-on-one recitation sessions.">
      <HomepageHeader />
      <main>
        <HomepageCards />
        <section className={styles.introSection}>
          <div className="container">
            <p>
              {siteConfig.title} explains how to use Tilawah, whether you are a student, a
              parent, a teacher, or an admin. Start with the{' '}
              <Link to="/docs/getting-started/overview">Overview</Link>, or jump to the{' '}
              <Link to="/docs/faq">FAQ</Link>.
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
