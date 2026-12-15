import { Diagram } from '../../components/Diagram';
import { drMeowMeow as project } from '../../data/projects';
import styles from './CaseStudy.module.css';

const userStories = [
  'As a user, I want only my own pets and records to be visible to me, so that my data stays private.',
  "As a user, I want to sign in with my Google account, so that I don't need another password.",
  "As a user, I want to create one appointment for all my pets at once, so that I don't have to enter the same visit several times.",
  "As a user, I want the vet's office filled in automatically when I choose a vet, so that I don't have to type out long addresses.",
  "As a user, I want my pet's age automatically calculated from its birthdate so it will always be accurate.",
  "As a user, I want a warning before I navigate away from a form with unsaved changes, so that I don't lose my entered data.",
  "As a user, I want to log my pets' health conditions, medications with specific dosages and stop dates, and behavioral patterns, so I have a complete medical history to share with my vet.",
];

export function DrMeowMeowRequirements() {
  return (
    <>
      <section className="card" aria-labelledby="sitemap-title">
        <h2 id="sitemap-title">Requirements &amp; Information Architecture</h2>
        <h3>Sitemap</h3>
        <p>
          My original design had standalone pages for every table in the database. Food,
          Medications, Vaccines, Vets, Health Conditions, and Behaviors all had their own pages. To
          improve user experience, I consolidated these pages into a more centralized structure in
          the Pet Profile view.
        </p>
        <p>
          Dedicated operational views were also added, such as Edit Pet Profile, Add New Pet, Add
          New Appointment, and Add New Vet. These pages all handle bulk data entry while the Pet
          Profile supports quick inline edits to individual records.
        </p>
        <p>
          The User Profile page was scrapped in favor of a simpler Account page. {project.name} has
          no social media features so I didn&apos;t see a need for individual user profiles.
          Instead, the Account page handles account management, such as updating login credentials.
        </p>
        <Diagram
          src="/images/dr-meow-meow-sitemap-v1.webp"
          width={1122}
          height={412}
          label="Sitemap v1 · Initial structure"
          alt={`The original sitemap for ${project.name}, with a separate page for each database table.`}
          caption="Sitemap v1. Diagram made using draw.io."
        />
        <Diagram
          src="/images/dr-meow-meow-sitemap-v2.webp"
          width={1522}
          height={372}
          label="Sitemap v2 · Consolidated workflow"
          alt={`The final sitemap for ${project.name}, with records consolidated into the Pet Profile view and dedicated pages for adding pets, appointments and vets.`}
          caption="Sitemap v2. Diagram made using draw.io."
        />
      </section>

      <section className="card" aria-labelledby="user-stories-title">
        <h3 id="user-stories-title">User Stories</h3>
        <p>
          Before designing the database schema or mapping out the interface, I defined{' '}
          {`${project.name}'s`} core functionality from the perspective of a pet parent. The
          following user stories helped define the Minimum Viable Product and ensured that every
          architectural decision directly served a practical user need.
        </p>
        <ol className={styles.storyList}>
          {userStories.map((story, index) => (
            <li key={story} className={styles.storyItem}>
              <span className={styles.storyIndex} aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className={styles.storyText}>{story}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
