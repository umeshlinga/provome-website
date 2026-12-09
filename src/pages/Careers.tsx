import { useState, type CSSProperties } from 'react';
import { LiveVideo } from '../components/LiveVideo';
import { VisualBand } from '../components/VisualBand';
import {
  TEAMS,
  ROLES,
  LOCATION,
  GENERAL_APPLY_HREF,
  LINKEDIN_URL,
} from '../data/roles';

const PRINCIPLES = [
  {
    title: 'Evidence before answers',
    body: 'The company\u2019s whole method in four words. Nothing ships — no answer, no claim, no number about ourselves — until the evidence under it can be shown.',
  },
  {
    title: 'Cite. Verify. Answer. Or decline.',
    body: 'The order matters. An answer is the third step, not the first, and the fourth step is always available. Declining is not the absence of a result; done properly, it is one.',
  },
  {
    title: 'Freeze the test before you run it',
    body: 'Evaluation sets are fixed before the run and judged blind. We do not tune to the test and then report the score. The benchmark is a public commitment, and it can prove us wrong.',
  },
  {
    title: 'A decline is a result, not a failure',
    body: 'Every decline explains what was searched, what was found, and what proof was missing. The person asking gets a map, not a dead end — and so does the team that has to improve it.',
  },
  {
    title: 'Show your work',
    body: 'Claims carry their sources. Numbers carry their method. Code carries its tests. If a thing cannot be inspected, it does not go out under the company\u2019s name.',
  },
];

export default function Careers() {
  const [filter, setFilter] = useState<string>('all');
  const visibleTeams = TEAMS.filter(
    (t) => filter === 'all' || filter === t.id,
  );

  return (
    <>
      <section className="page-hero has-side-art">
        <div className="wrap">
          <div className="hero-text">
            <span className="eyebrow">Careers</span>
            <h1>Help build the evidence layer for biology.</h1>
            <p className="lede">
              Provome is an early-stage company with a founding team still being formed. The work
              is a scientific AI that answers only when the evidence holds — and the people who
              join now will set the standard everyone after them is measured against.
            </p>
            <p style={{ marginTop: 26 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  document
                    .getElementById('open-roles')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                See open roles
              </button>{' '}
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() =>
                  document
                    .getElementById('how-we-work')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
              >
                How we work
              </button>
            </p>
          </div>
        </div>
        <div
          className="side-art"
          style={{ '--art-fade': '#fbfcfe' } as CSSProperties}
          aria-hidden="true"
        >
          <LiveVideo
            webm="/provome-website/media/complexes-live.webm"
            mp4="/provome-website/media/complexes-live.mp4"
            poster="/provome-website/media/protein-complexes.webp"
            width={1206}
            height={670}
            position="50% 42%"
          />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
      </section>

      <section className="section" id="how-we-work">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">How we work</span>
            <h2 className="h2">Five principles. No exceptions for convenience.</h2>
            <p className="lede">
              These are not values written for a careers page. They are the rules the product
              already runs under — the same rules will run the team.
            </p>
          </div>
          <div className="grid cols-2 reveal">
            {PRINCIPLES.map((p, i) => (
              <article className="card" key={p.title}>
                <span className="eyebrow">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="h3">{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
            <article className="card">
              <span className="eyebrow">The honest part</span>
              <h3 className="h3">Early means early</h3>
              <p>
                Provome is a young company. Joining now means founding-team scope: broad
                responsibility, direct contact with the science, and problems nobody has
                proceduralised yet. For the right person, that is the attraction. We would
                rather say it plainly than dress it up.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section silver" id="open-roles">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Open roles</span>
            <h2 className="h2">Nine roles. Four teams. One standard.</h2>
            <p className="lede">
              Every role is full-time, based in {LOCATION}. Open a role to see what it works
              on, what the person in it brings, and how to apply.
            </p>
          </div>

          <div className="role-filters reveal" role="group" aria-label="Filter roles by team">
            <button
              type="button"
              className={`filter-pill${filter === 'all' ? ' active' : ''}`}
              aria-pressed={filter === 'all'}
              onClick={() => setFilter('all')}
            >
              All teams
            </button>
            {TEAMS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`filter-pill${filter === t.id ? ' active' : ''}`}
                aria-pressed={filter === t.id}
                onClick={() => setFilter(t.id)}
              >
                {t.name}
              </button>
            ))}
          </div>

          {visibleTeams.map((team) => (
            <div className="team-block reveal" key={team.id}>
              <div className="team-head">
                <h3 className="h3">{team.name}</h3>
                <p>{team.blurb}</p>
              </div>
              <ul className="role-list">
                {ROLES.filter((r) => r.team === team.id).map((role) => (
                  <li key={role.slug}>
                    <a className="role-row" href={`#/careers/${role.slug}`}>
                      <span className="role-main">
                        <span className="role-title">{role.title}</span>
                        <span className="role-summary">{role.summary}</span>
                      </span>
                      <span className="role-meta">
                        <span>Full-time</span>
                        <span>{LOCATION}</span>
                      </span>
                      <svg
                        className="role-arrow"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m13 6 6 6-6 6" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <VisualBand
        src="/provome-website/media/molecule-spheres.webp"
        width={1206}
        height={1165}
        label="Conceptual artwork: glass molecule spheres in blue and silver"
        top="#f5f7fa"
        bottom="#ffffff"
        position="50% 40%"
        live={{
          webm: '/provome-website/media/spheres-live.webm',
          mp4: '/provome-website/media/spheres-live.mp4',
        }}
      />

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Don&rsquo;t see your role?</span>
            <h2 className="h2">Write anyway.</h2>
            <p className="lede">
              A founding team is not a fixed org chart. If the standard on this page is the
              standard you already work to, and the role you would do here is not listed, send
              a general application: your resume, and a short note on the hardest evidence
              problem you have worked on.
            </p>
          </div>
          <div className="reveal">
            <a className="btn btn-primary" href={GENERAL_APPLY_HREF}>
              Apply generally
            </a>{' '}
            <a
              className="btn btn-ghost"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn
            </a>
          </div>
          <p className="dim-note reveal">
            Applications go directly to the founder — there is no applicant tracking system
            and no form that submits into the void.
          </p>
        </div>
      </section>
    </>
  );
}
