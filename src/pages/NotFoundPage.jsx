import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <section className="card card--centered" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p>Sorry, the page you were looking for doesn&apos;t exist or has moved.</p>
      <p>
        <Link to="/">Go to the home page</Link>
      </p>
    </section>
  );
}
