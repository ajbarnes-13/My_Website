import { LuArrowLeft, LuTriangleAlert } from 'react-icons/lu';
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
        An unexpected error occurred while loading this page. Please try again.
      </p>
      <ul className="action-list">
        <li>
          <Link className="button" to="/">
            <LuArrowLeft size={16} aria-hidden="true" />
            <span>Go to the home page</span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
