import { Link } from 'react-router';
import { mainNav, site } from '../data/site';
import { PillNav } from './PillNav';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  return (
    <header className={`surface-chrome ${styles.header}`}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.brand}>
            <Link to="/">{site.name}</Link>
          </p>
          <p className={styles.role}>{site.role}</p>
          <ul className={styles.skills} aria-label="Core skills">
            {site.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
        <PillNav label="Main" items={mainNav} />
      </div>
    </header>
  );
}
