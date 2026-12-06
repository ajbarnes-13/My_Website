import { Link, isRouteErrorResponse, useRouteError } from 'react-router';
import { NotFoundPage } from './NotFoundPage';

/** Route error boundary, rendered inside the site layout. */
export function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) return <NotFoundPage />;

  if (import.meta.env.DEV) console.error(error);

  return (
    <section className="card card--centered" role="alert" aria-labelledby="error-title">
      <h1 id="error-title">Something went wrong</h1>
      <p>An unexpected error occurred while loading this page. Please try again.</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </section>
  );
}
