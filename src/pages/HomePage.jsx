import { FaLinkedin } from 'react-icons/fa';
import {
  LuArrowRight,
  LuDatabase,
  LuFileText,
  LuLayers,
  LuTerminal,
  LuWorkflow,
} from 'react-icons/lu';
import { Link } from 'react-router';
import { EmailItem } from '../components/EmailItem';
import { ExternalLink } from '../components/ExternalLink';
import { ProjectCard } from '../components/ProjectCard';
import { TagList } from '../components/TagList';
import { featuredProject } from '../data/projects';
import { site } from '../data/site';
import styles from './HomePage.module.css';

const pillars = [
  {
    id: 'operations',
    icon: LuWorkflow,
    badge: '6 Years · Insurance Operations',
    title: 'Operations & Clear Documentation',
    body: "My path to tech started with an interest in human behavior. After earning an Anthropology degree, I spent six years in insurance operations untangling high-volume processing pipelines and resolving bottlenecks. That experience taught me that when workflows break down and instructions don't exist, business stalls. I learned firsthand that clear, accurate documentation is the backbone of any functional company.",
  },
  {
    id: 'engineering',
    icon: LuDatabase,
    badge: 'B.S. Computer Science · Minor in Env. Science',
    title: 'Full-Stack & Relational Systems',
    body: 'I returned to school for Computer Science to build the systems I used to operate. My technical work focuses on the MERN stack and relational SQL databases. I also minored in Environmental Science, which sharpened my ability to analyze complex, interconnected systems.',
  },
  {
    id: 'architecture',
    icon: LuLayers,
    badge: 'Software Development Lifecycle',
    title: 'Systems-First Planning',
    body: 'I write code, but the planning stage is my favorite part of the lifecycle. I love mapping out system architecture, database relationships, and user interfaces. This systems-first mindset naturally drives my work across the entire software development lifecycle.',
  },
];

export function HomePage() {
  return (
    <div className="stack">
      <section className={`card card--accent ${styles.hero}`} aria-labelledby="about-title">
        <p className="eyebrow">
          <LuTerminal size={15} aria-hidden="true" />
          <span>
            {site.name} &middot; {site.role}
          </span>
        </p>
        <h1 id="about-title" className={styles.heroTitle}>
          About Me
        </h1>
        <p className={`lead ${styles.heroLead}`}>
          Hello, I&apos;m Alice. I am a Software Engineer. I build full-stack web applications and
          write the documentation that makes them simple to use.
        </p>

        <div className={styles.stackGroup}>
          <span className={styles.stackLabel} id="core-stack-label">
            Core technologies
          </span>
          <TagList
            items={site.skills}
            className={styles.heroTags}
            aria-labelledby="core-stack-label"
          />
        </div>

        <ul className="action-list">
          <li>
            <Link className="button" to="/portfolio">
              <span>Explore Portfolio</span>
              <LuArrowRight size={16} aria-hidden="true" />
            </Link>
          </li>
          <li>
            <Link className="button button--secondary" to="/resume">
              <LuFileText size={16} aria-hidden="true" />
              <span>View Resume</span>
            </Link>
          </li>
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="background-title">
        <header className={styles.sectionHeader}>
          <h2 id="background-title">Background &amp; Engineering Approach</h2>
        </header>
        <div className={styles.pillars}>
          {pillars.map(({ id, icon: Icon, badge, title, body }) => (
            <article key={id} className={`card ${styles.pillar}`}>
              <div className={styles.pillarIcon} aria-hidden="true">
                <Icon size={22} />
              </div>
              <div className={styles.pillarBody}>
                <p className={styles.pillarBadge}>{badge}</p>
                <h3 className={styles.pillarTitle}>{title}</h3>
                <p className={styles.pillarText}>{body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProjectCard project={featuredProject} showSections={false} />

      <section className="card" aria-labelledby="contact-title">
        <h2 id="contact-title">Get in touch</h2>
        <p>Questions about my work, or a role to discuss? Email me or message me on LinkedIn.</p>
        <ul className="action-list">
          <EmailItem className="button" />
          <li>
            <ExternalLink className="button button--secondary" href={site.social.linkedin.url}>
              <FaLinkedin size={16} aria-hidden="true" />
              <span>{site.social.linkedin.label}</span>
            </ExternalLink>
          </li>
        </ul>
      </section>
    </div>
  );
}
