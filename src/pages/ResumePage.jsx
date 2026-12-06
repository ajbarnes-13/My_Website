import { ContactEmail } from '../components/ContactEmail';
import { ExternalLink } from '../components/ExternalLink';
import { ResumeActions } from '../components/ResumeActions';
import { resume } from '../data/resume';
import { site } from '../data/site';
import styles from './ResumePage.module.css';

function ResumeSection({ id, title, children }) {
  return (
    <section className="card" aria-labelledby={id}>
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Bullets({ items }) {
  return (
    <ul className={styles.bullets}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ResumePage() {
  return (
    <div className="stack">
      <header className="card card--centered">
        <h1 className={styles.name}>{site.name}</h1>
        <p className={styles.pronouns}>({site.pronouns})</p>
        <ul className={styles.contact} aria-label="Contact">
          <li>{site.location}</li>
          <li>
            <ContactEmail />
          </li>
          <li>
            <ExternalLink href={site.social.github.url}>{site.social.github.label}</ExternalLink>
          </li>
          <li>
            <ExternalLink href={site.social.linkedin.url}>
              {site.social.linkedin.label}
            </ExternalLink>
          </li>
          <li className="print-only">{site.url.replace('https://', '')}</li>
        </ul>
        <ResumeActions />
      </header>

      <ResumeSection id="summary" title="Professional Summary">
        <p>{resume.summary}</p>
      </ResumeSection>

      <ResumeSection id="education" title="Education">
        <ul className={styles.entries}>
          {resume.education.map(({ school, degree, date }) => (
            <li key={school}>
              <strong>{school}:</strong> <em>{degree}</em> | <em>{date}</em>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection id="skills" title="Technical Skills">
        <ul className={styles.entries}>
          {resume.skills.map(({ label, items }) => (
            <li key={label}>
              <strong>{label}:</strong> {items}
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection id="projects" title="Technical Projects">
        {resume.projects.map(({ kind, name, url, stack, date, bullets }) => (
          <article key={name} className={styles.entry}>
            <h3 className={styles.entryTitle}>
              {kind}: {url ? <ExternalLink href={url}>{name}</ExternalLink> : name}
            </h3>
            <p className={styles.entryMeta}>
              <em>{stack}</em> | {date}
            </p>
            <Bullets items={bullets} />
          </article>
        ))}
      </ResumeSection>

      <ResumeSection id="experience" title="Professional Experience">
        {resume.experience.map(({ company, note, title, date, bullets }) => (
          <article key={company} className={styles.entry}>
            <h3 className={styles.entryTitle}>
              {company}
              {note && <span className={styles.note}> ({note})</span>}
            </h3>
            <p className={styles.entryMeta}>
              <em>
                {title} | {date}
              </em>
            </p>
            <Bullets items={bullets} />
          </article>
        ))}
      </ResumeSection>
    </div>
  );
}
