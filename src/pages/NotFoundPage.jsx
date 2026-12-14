import { LuArrowLeft, LuCompass, LuFolderKanban } from 'react-icons/lu';
import { Link } from 'react-router';
import styles from './StatusPage.module.css';

export function NotFoundPage() {
  return (
    <section
      className={`card card--centered ${styles.statusCard}`}
      aria-labelledby="not-found-title"
    >
      <p className={styles.badge}>
        <LuCompass size={16} aria-hidden="true" />
        <span>404 &middot; Route not found</span>
      </p>
      <h1 id="not-found-title" className={styles.title}>
        Page not found
      </h1>
      <p className={styles.message}>
        Sorry, the page you were looking for doesn&apos;t exist or has moved.
      </p>
      <ul className="action-list">
        <li>
          <Link className="button" to="/">
            <LuArrowLeft size={16} aria-hidden="true" />
            <span>Go to the home page</span>
          </Link>
        </li>
        <li>
          <Link className="button button--secondary" to="/portfolio">
            <LuFolderKanban size={16} aria-hidden="true" />
            <span>Browse portfolio</span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
