import { Link } from 'react-router';
import { mainNav, site } from '../data/site';
import { PillNav } from './PillNav';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={`surface-chrome ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.identity}>
          <Link to="/" className={styles.brandLink}>
            <span className={styles.monogram} aria-hidden="true">
              AB
            </span>
            <span className={styles.brandText}>
              <span className={styles.brand}>{site.name}</span>
              <span className={styles.role}>{site.role}</span>
            </span>
          </Link>
        </div>
        <PillNav label="Main" items={mainNav} />
      </div>
    </header>
  );
}
