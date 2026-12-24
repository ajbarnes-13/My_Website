import { pentails as project } from '../../data/projects';
import styles from './CaseStudy.module.css';

const schemaChanges = [
  {
    term: 'Database Normalization',
    description:
      "Habit logs and suggestions each stored a user ID that their parent habit or article already had. I removed the copies, so a record's owner is stored in one place and can't fall out of step.",
  },
  {
    term: 'One Source for Logins',
    description:
      'The first design had columns for password hashes and encrypted two-step login secrets. When accounts moved to Firebase Authentication, I dropped those columns instead of keeping a second copy. Each user now points to one Firebase account.',
  },
  {
    term: 'Papers as Their Own Table',
    description:
      'An article used to carry its own "top story" mark. Now each weekly or monthly paper is a row that points to its lead story, so a story can lead its weekly paper without also leading the monthly one.',
  },
  {
    term: 'Saved Paper Numbers',
    description:
      'Each paper has a volume, month and week number, such as No. 1.2.5. The number is saved, not worked out each time, so changing how often a paper comes out never renumbers the old ones.',
  },
  {
    term: 'One Undo Step per Person',
    description:
      'Before each change, the server saves how things were. It keeps only the latest step, because putting back an older one could wipe out newer work. Deleted stories are hidden at once and removed for good a day later.',
  },
  {
    term: 'Hashes, Not Secrets',
    description:
      'Backup codes, emailed waitlist links and app logins are saved only as SHA-256 hashes. A leaked copy of those tables would not contain a code, link or token that works.',
  },
];

export function PentailsDatabase() {
  return (
    <section className="card" aria-labelledby="db-title">
      <h2 id="db-title">Database Architecture</h2>
      <h3>How the schema changed</h3>
      <p>
        {project.name} started with a schema for articles, sections, habits, gratitude, workouts and
        milestones. As features were built, the schema changed with them.
      </p>
      <p>
        Every change is a numbered SQL migration that runs once, in order, and is never edited
        afterward. Development, testing and the live site all build their tables from the same
        files.
      </p>
      <dl className={`wide-block ${styles.archGrid}`}>
        {schemaChanges.map(({ term, description }) => (
          <div key={term} className={styles.archCard}>
            <dt className={styles.archTerm}>{term}</dt>
            <dd className={styles.archDesc}>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
