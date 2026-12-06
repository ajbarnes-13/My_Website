// Imported as a URL so Vite fingerprints the file name (/assets/Alice-Barnes-Resume-<hash>.pdf):
// the PDF has no guessable address and is never linked from the pre-rendered HTML.
import resumePdfUrl from '../assets/Alice-Barnes-Resume.pdf?url';
import { useHydrated } from '../hooks/useHydrated';

/**
 * Download / print actions for the resume. Rendered only in the browser, so
 * crawlers reading the static HTML never see a link to the PDF (which contains
 * contact details), and printing needs JavaScript anyway.
 */
export function ResumeActions() {
  const hydrated = useHydrated();

  if (!hydrated) return null;

  return (
    <ul className="action-list no-print">
      <li>
        <a
          className="button"
          href={resumePdfUrl}
          download="Alice-Barnes-Resume.pdf"
          type="application/pdf"
          rel="nofollow"
        >
          Download PDF resume
        </a>
      </li>
      <li>
        <button type="button" className="button button--secondary" onClick={() => window.print()}>
          Print this page
        </button>
      </li>
    </ul>
  );
}
