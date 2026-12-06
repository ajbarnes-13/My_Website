import { ExternalLink } from '../../components/ExternalLink';
import { drMeowMeow as project } from '../../data/projects';

export function DrMeowMeowOverview() {
  return (
    <section className="card" aria-labelledby="overview-title">
      <h2 id="overview-title">Overview</h2>
      <figure className="figure-inline">
        <img
          src={project.image.src}
          width={project.image.width / 2}
          height={Math.round(project.image.height / 2)}
          alt={project.image.alt}
          decoding="async"
        />
        <figcaption>Mascot illustration created with Google Gemini.</figcaption>
      </figure>
      <p>
        <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> is a full-stack pet
        health and behavior tracking app, built with React on the frontend, a Node.js/Express REST
        API on the backend, and a MySQL database, with Firebase handling authentication. The idea
        started with my cat, Sunny (aka Bun-bun). She began having health problems, and I found
        myself struggling to piece together a timeline: when did this start, how often is it
        happening, is there a pattern I&apos;m missing? I built the first version of this app to
        solve that one problem for myself. Since I also enjoy collecting data about my interests, it
        quickly grew into a much larger app for tracking appointments, medications, vaccines, food,
        and behavior, all backed by a REST API I designed and built from scratch. The goal is for
        any pet parent to keep their pet&apos;s data organized in one place, instead of relying on
        faulty memory or scattered notes.
      </p>

      <h3>How to use</h3>
      <p>
        To look around without making an account, open the{' '}
        <ExternalLink href={project.demoUrl}>{project.name} demo</ExternalLink>. It signs you
        straight into a shared demo account with sample pets already set up, no login needed.{' '}
        <strong>Note:</strong> Because the demo account is shared, changing its email or password
        and deleting the account are disabled.
      </p>
      <p>
        To try those features, or to start tracking your own pets, open{' '}
        <ExternalLink href={project.liveUrl}>{project.name}</ExternalLink> and follow the on-screen
        prompts to make your own account.
      </p>
    </section>
  );
}
