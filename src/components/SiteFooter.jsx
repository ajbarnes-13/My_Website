import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { site } from '../data/site';
import { ExternalLink } from './ExternalLink';
import styles from './SiteFooter.module.css';
import { Treeline } from './Treeline';

const icons = { github: FaGithub, linkedin: FaLinkedin };

export function SiteFooter() {
  return (
    <footer className={`surface-chrome ${styles.footer}`}>
      <Treeline className={styles.treeline} />
      <div className={styles.bar}>
        <div className={`container ${styles.inner}`}>
          <p className={styles.copyright}>
            &copy; {__BUILD_YEAR__} {site.name}
          </p>
          <ul className={styles.social}>
            {Object.entries(site.social).map(([key, { label, url }]) => {
              const Icon = icons[key];
              return (
                <li key={key}>
                  <ExternalLink href={url} className={styles.socialLink}>
                    <Icon size={24} aria-hidden="true" focusable="false" />
                    <span className="visually-hidden">{label}</span>
                  </ExternalLink>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
