import {
  ROLES,
  LOCATION,
  ABOUT_PROVOME,
  WHY_PROVOME,
  EQUAL_OPPORTUNITY,
  applyHref,
  teamName,
  type Role,
} from '../data/roles';

export default function CareerRole({ role }: { role: Role }) {
  const others = ROLES.filter((r) => r.team === role.team && r.slug !== role.slug);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumb">
            <a href="#/careers">Careers</a>
            <span aria-hidden="true"> / </span>
            {teamName(role.team)}
          </p>
          <h1>{role.title}</h1>
          <p className="lede">{role.summary}</p>
          <div className="role-facts">
            <span className="fact-chip">{teamName(role.team)}</span>
            <span className="fact-chip">Full-time</span>
            <span className="fact-chip">{LOCATION}</span>
          </div>
          <p style={{ marginTop: 28 }}>
            <a className="btn btn-primary" href={`#/careers/${role.slug}/apply`}>
              Apply for this role
            </a>{' '}
            <a className="btn btn-ghost" href="#/careers">
              All open roles
            </a>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 56 }}>
            <span className="eyebrow">The company</span>
            <h2 className="h2 role-h2">About Provome</h2>
            <p className="lede">{ABOUT_PROVOME}</p>
          </div>

          <div className="reveal" style={{ marginBottom: 56 }}>
            <span className="eyebrow">The role</span>
            <h2 className="h2 role-h2">Responsibilities</h2>
            <ul className="checklist roomy">
              {role.responsibilities.map((item) => (
                <li key={item.slice(0, 32)}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="reveal" style={{ marginBottom: 56 }}>
            <span className="eyebrow">Requirements</span>
            <h2 className="h2 role-h2">Qualifications</h2>
            <ul className="checklist roomy">
              {role.qualifications.map((item) => (
                <li key={item.slice(0, 32)}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="role-detail-grid">
            <div className="reveal">
              <span className="eyebrow">The work</span>
              <h2 className="h2 role-h2">What you will work on</h2>
              <ul className="checklist roomy">
                {role.workOn.map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="reveal">
              <span className="eyebrow">The person</span>
              <h2 className="h2 role-h2">What you bring</h2>
              <ul className="checklist roomy">
                {role.bring.map((item) => (
                  <li key={item.slice(0, 32)}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal" style={{ marginTop: 56 }}>
            <span className="eyebrow">Also valued</span>
            <h2 className="h2 role-h2">Preferred qualifications</h2>
            <ul className="checklist roomy">
              {role.preferred.map((item) => (
                <li key={item.slice(0, 32)}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="reveal" style={{ marginTop: 56 }}>
            <span className="eyebrow">The offer</span>
            <h2 className="h2 role-h2">Why Provome</h2>
            <div className="callout">
              {WHY_PROVOME.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </div>

          <div className="callout reveal" style={{ marginTop: 56 }}>
            <p>
              <strong>How to apply.</strong> The application form is the whole application:
              your details, your resume, and three questions answered in your own words —
              including the hardest evidence problem you have worked on, what the evidence
              was, what it could not support, and what you did about it. The founder reads
              the questions first.
            </p>
          </div>
          <p
            className="reveal"
            style={{ marginTop: 24, fontSize: '0.875rem', color: 'var(--muted)' }}
          >
            {EQUAL_OPPORTUNITY}
          </p>
          <div className="reveal" style={{ marginTop: 28 }}>
            <a className="btn btn-primary" href={`#/careers/${role.slug}/apply`}>
              Apply for this role
            </a>
            <p style={{ marginTop: 14, fontSize: '0.95rem' }}>
              <a href={applyHref(role)}>or apply by email instead</a>
            </p>
          </div>

          {others.length > 0 && (
            <div style={{ marginTop: 72 }}>
              <span className="eyebrow">More in {teamName(role.team)}</span>
              <ul className="role-list" style={{ marginTop: 18 }}>
                {others.map((r) => (
                  <li key={r.slug}>
                    <a className="role-row" href={`#/careers/${r.slug}`}>
                      <span className="role-main">
                        <span className="role-title">{r.title}</span>
                        <span className="role-summary">{r.summary}</span>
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
          )}
        </div>
      </section>
    </>
  );
}
