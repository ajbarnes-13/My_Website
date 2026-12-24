import { LuPlay, LuUserPlus } from 'react-icons/lu';
import { ExternalLink } from '../../components/ExternalLink';
import { DemoButton, LiveAppButton } from '../../components/ProjectButtons';
import { TagList } from '../../components/TagList';
import { drMeowMeow as project } from '../../data/projects';
import styles from './CaseStudy.module.css';

export function DrMeowMeowOverview() {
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
        <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> is a full-stack pet
        health and behavior tracking app, built with React on the frontend, a Node.js/Express REST
        API on the backend, and a MySQL database, with Firebase handling authentication.
      </p>
      <TagList items={project.stack} aria-label="Tech stack" />

      <h3>Why I built it</h3>
      <p>
        The idea started with my cat, Sunny (aka Bun-bun). She began having health problems, and I
        found myself struggling to piece together a timeline: when did this start, how often is it
        happening, is there a pattern I&apos;m missing? I built the first version of this app to
        solve that one problem for myself.
      </p>
      <p>
        Since I also enjoy collecting data about my interests, it quickly grew into a much larger
        app for tracking appointments, medications, vaccines, food, and behavior, all backed by a
        REST API I designed and built from scratch. The goal is for any pet parent to keep their
        pet&apos;s data organized in one place, instead of relying on faulty memory or scattered
        notes.
      </p>

      <h3>Mobile app in progress</h3>
      <p>
        I&apos;m building an Android app with React Native that uses the same REST API as the
        website. So far you can log in, manage your pets and their health records, and keep track of
        appointments and vets. An iPhone version is planned for later.
      </p>

      <h3 className={styles.gridHeading}>How to use</h3>
      <div className={`wide-block ${styles.modeGrid}`}>
        <div className={`${styles.modeCard} ${styles.modeCardHighlight}`}>
          <h4 className={styles.modeTitle}>
            <LuPlay size={16} aria-hidden="true" />
            <span>Instant Demo Mode</span>
          </h4>
          <p>
            To look around without making an account, open the{' '}
            <ExternalLink href={project.demoUrl}>{project.name} demo</ExternalLink>. You get your
            own private copy with sample pets already set up, so add, change, or delete anything you
            like. It&apos;s deleted after 24 hours.
          </p>
          <p>
            <strong>Note:</strong> Account features, such as changing the email or password,
            changing pet photos, and deleting the account, are turned off in the demo.
          </p>
          <div>
            <DemoButton project={project} />
          </div>
        </div>

        <div className={styles.modeCard}>
          <h4 className={styles.modeTitle}>
            <LuUserPlus size={16} aria-hidden="true" />
            <span>Personal Account</span>
          </h4>
          <p>
            To try account management features, or to start tracking your own pets, open{' '}
            <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> and follow the
            on-screen prompts to make your own account. It&apos;s free, and you can download or
            delete your data at any time.
          </p>
          <div>
            <LiveAppButton project={project} secondary />
          </div>
        </div>
      </div>
    </section>
  );
}
