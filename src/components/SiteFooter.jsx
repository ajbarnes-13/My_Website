import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { site } from '../data/site';
import { EmailItem } from './EmailItem';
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
        <div className={styles.contact}>
          <p className={styles.contactLabel} id="footer-contact-label">
            Contact
          </p>
          <ul className={styles.social} aria-labelledby="footer-contact-label">
            <EmailItem className={styles.socialLink}>Email</EmailItem>
            {Object.entries(site.social).map(([key, { label, url }]) => {
              const Icon = icons[key];
              return (
                <li key={key}>
                  <ExternalLink href={url} className={styles.socialLink}>
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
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
