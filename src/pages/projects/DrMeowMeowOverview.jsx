import { LuExternalLink, LuPlay, LuUserPlus } from 'react-icons/lu';
import { ExternalLink } from '../../components/ExternalLink';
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
        API on the backend, and a MySQL database, with Firebase handling authentication. The idea
        started with my cat, Sunny (aka Bun-bun). She began having health problems, and I found
        myself struggling to piece together a timeline: when did this start, how often is it
        happening, is there a pattern I&apos;m missing? I built the first version of this app to
        solve that one problem for myself. Since I also enjoy collecting data about my interests, it
        quickly grew into a much larger app for tracking appointments, medications, vaccines, food,
        and behavior, all backed by a REST API I designed and built from scratch. The goal is for
        any pet parent to keep their pet&apos;s data organized in one place, instead of relying on
        faulty memory or scattered notes.
      </p>

      <h3>How to use</h3>
      <div className={`wide-block ${styles.modeGrid}`}>
        <div className={`${styles.modeCard} ${styles.modeCardHighlight}`}>
          <p className={styles.modeTitle}>
            <LuPlay size={16} aria-hidden="true" />
            <span>Instant Demo Mode</span>
          </p>
          <p>
            To look around without making an account, open the{' '}
            <ExternalLink href={project.demoUrl}>{project.name} demo</ExternalLink>. It signs you
            straight into a shared demo account with sample pets already set up, no login needed.
          </p>
          <p>
            <strong>Note:</strong> Because the demo account is shared, changing its email or
            password and deleting the account are disabled.
          </p>
          <div>
            <ExternalLink className="button" href={project.demoUrl}>
              <LuPlay size={15} aria-hidden="true" />
              <span>Try the demo</span>
            </ExternalLink>
          </div>
        </div>

        <div className={styles.modeCard}>
          <p className={styles.modeTitle}>
            <LuUserPlus size={16} aria-hidden="true" />
            <span>Personal Account</span>
          </p>
          <p>
            To try account management features, or to start tracking your own pets with private
            record isolation, open{' '}
            <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> and follow the
            on-screen prompts to make your own account.
          </p>
          <div>
            <ExternalLink className="button button--secondary" href={project.liveUrl}>
              <span>Open live app</span>
              <LuExternalLink size={15} aria-hidden="true" />
            </ExternalLink>
          </div>
        </div>
      </div>
    </section>
  );
}
