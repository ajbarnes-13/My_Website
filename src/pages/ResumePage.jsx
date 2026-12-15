import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { LuBriefcase, LuCodeXml, LuFolderGit2, LuGraduationCap, LuUserCheck } from 'react-icons/lu';
import { Link } from 'react-router';
import { EmailItem } from '../components/EmailItem';
import { ExternalLink } from '../components/ExternalLink';
import { ResumeActions } from '../components/ResumeActions';
import { TagList } from '../components/TagList';
import { resume } from '../data/resume';
import { site } from '../data/site';
import styles from './ResumePage.module.css';

const sectionLinks = [
  { to: '#summary', label: 'Summary' },
  { to: '#education', label: 'Education' },
  { to: '#skills', label: 'Skills' },
  { to: '#projects', label: 'Projects' },
  { to: '#experience', label: 'Experience' },
];

function ResumeSection({ id, title, icon: Icon, children }) {
  return (
    <section className="card" aria-labelledby={id}>
      <h2 id={id} className={styles.sectionTitle} tabIndex={-1}>
        {Icon && <Icon size={16} className={styles.sectionIcon} aria-hidden="true" />}
        <span>{title}</span>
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
      <header className={`card card--centered card--accent ${styles.headerCard}`}>
        <div className={styles.nameRow}>
          <h1 className={styles.name}>{site.name}</h1>
          <span className={styles.pronouns}>({site.pronouns})</span>
        </div>
        <p className={styles.role}>{site.role}</p>

        <p className={`no-print ${styles.contactLabel}`} id="contact-label">
          Contact
        </p>
        <ul className={styles.contact} aria-labelledby="contact-label">
          <EmailItem className={styles.contactPill} />
          <li>
            <ExternalLink className={styles.contactPill} href={site.social.linkedin.url}>
              <FaLinkedin size={16} aria-hidden="true" />
              <span>{site.social.linkedin.label}</span>
            </ExternalLink>
          </li>
          <li>
            <ExternalLink className={styles.contactPill} href={site.social.github.url}>
              <FaGithub size={16} aria-hidden="true" />
              <span>{site.social.github.label}</span>
            </ExternalLink>
          </li>
          <li className="print-only">{site.url.replace('https://', '')}</li>
        </ul>

        <ResumeActions />

        <nav className={`no-print ${styles.jumpNav}`} aria-label="Resume sections">
          <ul className={styles.jumpList}>
            {sectionLinks.map(({ to, label }) => (
              <li key={to}>
                <Link className={styles.jumpLink} to={to}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <ResumeSection id="summary" title="Professional Summary" icon={LuUserCheck}>
        <p>{resume.summary}</p>
      </ResumeSection>

      <ResumeSection id="education" title="Education" icon={LuGraduationCap}>
        <ul className={styles.educationList}>
          {resume.education.map(({ school, degree, date }) => (
            <li key={school} className={styles.educationItem}>
              <div className={styles.educationHeader}>
                <strong className={styles.school}>{school}</strong>
                <span className={styles.dateBadge}>{date}</span>
              </div>
              <p className={styles.degree}>{degree}</p>
            </li>
          ))}
        </ul>
      </ResumeSection>

      <ResumeSection id="skills" title="Technical Skills" icon={LuCodeXml}>
        <div className={styles.skillGroups}>
          {resume.skills.map(({ label, items }) => (
            <div key={label} className={styles.skillGroup}>
              <h3 className={styles.skillGroupLabel}>{label}</h3>
              <TagList items={items} className={styles.skillChips} />
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection id="projects" title="Technical Projects" icon={LuFolderGit2}>
        <div className={styles.timeline}>
          {resume.projects.map(({ kind, name, url, stack, date, bullets }) => (
            <article key={name} className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <p className={styles.entryKind}>{kind}</p>
                  <h3 className={styles.entryTitle}>
                    {url ? <ExternalLink href={url}>{name}</ExternalLink> : name}
                  </h3>
                </div>
                <span className={styles.dateBadge}>{date}</span>
              </div>
              <TagList
                items={stack}
                className={styles.entryStack}
                aria-label={`${name} tech stack`}
              />
              <Bullets items={bullets} />
            </article>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection id="experience" title="Professional Experience" icon={LuBriefcase}>
        <div className={styles.timeline}>
          {resume.experience.map(({ company, note, title, date, bullets }) => (
            <article key={company} className={styles.entry}>
              <div className={styles.entryHeader}>
                <div>
                  <h3 className={styles.entryTitle}>
                    {company}
                    {note && <span className={styles.note}> ({note})</span>}
                  </h3>
                  <p className={styles.entryRole}>{title}</p>
                </div>
                <span className={styles.dateBadge}>{date}</span>
              </div>
              <Bullets items={bullets} />
            </article>
          ))}
        </div>
      </ResumeSection>
    </div>
  );
}
