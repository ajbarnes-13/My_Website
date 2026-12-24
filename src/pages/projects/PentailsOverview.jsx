import { ExternalLink } from '../../components/ExternalLink';
import { TagList } from '../../components/TagList';
import { pentails as project } from '../../data/projects';
import styles from './CaseStudy.module.css';

const workingFeatures = [
  'Write, save, publish, edit and delete stories, with an Undo button after every change.',
  'Weekly and monthly papers, with a History for the past year and an Archive for older ones.',
  "Accounts with optional two-step login, and a list of every device that's logged in.",
  'An early Android app, so far with sign-up, login and password reset only.',
];

const designDecisions = [
  {
    term: 'Papers Without a Timer',
    description:
      'No scheduled job publishes the papers. When someone opens their paper, the server adds any that have come out since their last visit. The date rules never read the database or the clock, so each one can be tested with plain dates.',
  },
  {
    term: 'Optional AI',
    description:
      'The API can ask an AI service for headlines and a separate text service, which uses no AI, for a section. If either one is slow or down, the other still answers, and people can always write their own headline.',
  },
  {
    term: 'One API, Two Clients',
    description:
      "The website logs in with a cookie and the Android app with a token, and both use the same routes. A password reset logs out both, and so can the person, from one list of where they're logged in.",
  },
];

export function PentailsOverview() {
  return (
    <section className="card" aria-labelledby="overview-title">
      <h2 id="overview-title">Overview</h2>
      <div className={styles.mascotFrame}>
        <img
          className={styles.mascotImage}
          src={project.image.src}
          width={project.image.width / 2}
          height={Math.round(project.image.height / 2)}
          alt={project.image.alt}
          decoding="async"
        />
      </div>
      <p>
        <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> is a private journal that
        lays out your entries as a newspaper. Each entry is an article filed under a section, such
        as World News for big life events, Sports for workouts or Op-Ed for reflections. Your
        articles then come out together as your own weekly or monthly paper.
      </p>
      <TagList items={project.stack} aria-label="Tech stack" />

      <h3>Why I&apos;m building it</h3>
      <p>
        I wanted to turn my physical journals into a printed magazine or newspaper, as a fun way to
        keep journaling interesting. I quickly realized how much work goes into making a newspaper,
        and how little free time I had. I kept wishing for an app that could do the formatting for
        me, so I decided to make one.
      </p>
      <p>
        The name is a play on words: you write the <em>tale</em> of your life with a <em>pen</em>.
        Then I found out that a pentail is a real animal, a treeshrew with a tail like a quill pen.
        An artist friend drew one holding a pen, and it became the mascot.
      </p>

      <h3>What works so far</h3>
      <p>
        {project.name} is scheduled to open in 2027. The website is live, but accounts are
        invite-only for now. These parts are built:
      </p>
      <ul>
        {workingFeatures.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <p>Headline suggestions while writing, daily check-ins and reports are still to come.</p>

      <h3 className={styles.gridHeading}>Design decisions</h3>
      <dl className={`wide-block ${styles.archGrid}`}>
        {designDecisions.map(({ term, description }) => (
          <div key={term} className={styles.archCard}>
            <dt className={styles.archTerm}>{term}</dt>
            <dd className={styles.archDesc}>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
