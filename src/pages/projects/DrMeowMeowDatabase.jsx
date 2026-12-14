import { Diagram } from '../../components/Diagram';
import { drMeowMeow as project } from '../../data/projects';
import styles from './CaseStudy.module.css';

const architecturalRefinements = [
  {
    term: 'Database Normalization',
    description:
      'The Vet Office attribute became a distinct entity to allow multiple veterinarians to share an office.',
  },
  {
    term: 'Data Isolation',
    description:
      "To prevent users from being able to access other users' pets, I added an Owner UID (tied to the user's Firebase Auth ID) to both the Pet and Vet Office tables. After verifying the user's login token, the backend uses this UID to scope every query to that specific account.",
  },
  {
    term: 'UI-Driven Refinements',
    description:
      "Specific entities were updated to support changes to the frontend. Appointment gained an Office foreign key and a Time field, Medication gained a Times Per Day attribute, and Food and Behavior gained Date Stopped attributes. This ensures that past prescriptions, diets, and behavioral patterns are retained in the pet's history so the user can access them later.",
  },
];

export function DrMeowMeowDatabase() {
  return (
    <section className="card" aria-labelledby="db-title">
      <h2 id="db-title">Database Architecture</h2>
      <h3>Entity-Relationship Diagram</h3>
      <p>
        The initial v1 ERD established the foundational data structure of {project.name}. As the
        frontend requirements changed, the ERD had to change with it to improve normalization, data
        security, and long-term record keeping.
      </p>
      <dl className={`wide-block ${styles.archGrid}`}>
        {architecturalRefinements.map(({ term, description }) => (
          <div key={term} className={styles.archCard}>
            <dt className={styles.archTerm}>{term}</dt>
            <dd className={styles.archDesc}>{description}</dd>
          </div>
        ))}
      </dl>
      <Diagram
        src="/images/dr-meow-meow-erd-v1.webp"
        width={772}
        height={828}
        label="ERD v1 · Initial schema"
        alt={`The original entity-relationship diagram for ${project.name}, with vet office stored as an attribute of Vet.`}
        caption="ERD v1. Diagram made using draw.io."
      />
      <Diagram
        src="/images/dr-meow-meow-erd-v2.webp"
        width={792}
        height={1008}
        label="ERD v2 · Normalized & user-scoped"
        alt={`The final entity-relationship diagram for ${project.name}, adding a Vet Office entity, Owner UID columns and date-stopped fields.`}
        caption="ERD v2. Diagram made using draw.io."
      />
    </section>
  );
}
