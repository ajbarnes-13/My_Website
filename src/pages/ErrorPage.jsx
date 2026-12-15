import { LuArrowLeft, LuRotateCw, LuTriangleAlert } from 'react-icons/lu';
import { Link, isRouteErrorResponse, useRouteError } from 'react-router';
import { NotFoundPage } from './NotFoundPage';
import styles from './StatusPage.module.css';

/** Route error boundary, rendered inside the site layout. */
export function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;

  if (import.meta.env.DEV) console.error(error);

  return (
    <section
      className={`card card--centered ${styles.statusCard}`}
      role="alert"
      aria-labelledby="error-title"
    >
      <p className={styles.badge}>
        <LuTriangleAlert size={16} aria-hidden="true" />
        <span>Unexpected error</span>
      </p>
      <h1 id="error-title" className={styles.title}>
        Something went wrong
      </h1>
      <p className={styles.message}>
        This page didn&apos;t load. The problem is with the site, not anything you did. Trying again
        often fixes it.
      </p>
      <ul className="action-list">
        <li>
          <button type="button" className="button" onClick={() => window.location.reload()}>
            <LuRotateCw size={16} aria-hidden="true" />
            <span>Try again</span>
          </button>
        </li>
        <li>
          <Link className="button button--secondary" to="/">
            <LuArrowLeft size={16} aria-hidden="true" />
            <span>Go to the home page</span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
