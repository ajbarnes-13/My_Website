import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { site } from '../data/site';
import { ExternalLink } from './ExternalLink';
import styles from './SiteFooter.module.css';

const icons = { github: FaGithub, linkedin: FaLinkedin };

export function SiteFooter() {
  return (
    <footer className={`surface-chrome ${styles.footer}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.meta}>
          <p className={styles.copyright}>
            &copy; {__BUILD_YEAR__} {site.name}
          </p>
          <p className={styles.tagline}>
            {site.role} &middot; Full-Stack Applications &amp; System Architecture
          </p>
        </div>
        <ul className={styles.social}>
          {Object.entries(site.social).map(([key, { label, url }]) => {
            const Icon = icons[key];
            return (
              <li key={key}>
                <ExternalLink href={url} className={styles.socialLink}>
                  <Icon size={20} aria-hidden="true" focusable="false" />
                  <span className="visually-hidden">{label}</span>
                </ExternalLink>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
