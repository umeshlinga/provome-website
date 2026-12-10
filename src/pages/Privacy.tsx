export default function Privacy() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Privacy</span>
          <h1>Privacy, stated plainly.</h1>
          <p className="lede">
            This is a static website with no tracking cookies or analytics. Hosting providers may retain standard server logs; job applications are processed by FormSubmit.
          </p>
          <p className="lede">Research use only. No clinical or diagnostic claims.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">What happens to information</span>
            <h2 className="h2">What information is processed.</h2>
          </div>
          <ul className="checklist reveal">
            <li>
              <strong>Visitors:</strong> this site sets no tracking cookies and runs no
              analytics. It has no accounts and no sign-ups. The host that serves the site
              may keep standard server logs, as any web host does.
            </li>
            <li>
              <strong>Job applications:</strong> the application form on the careers pages
              is processed by FormSubmit, a form-delivery service, and emailed to
              Provome&rsquo;s founder. Applications are used only to evaluate the applicant
              for the role they applied for. Applications are not posted publicly or sold. FormSubmit processes the submitted information to deliver it by email.
            </li>
            <li>
              <strong>Patient information:</strong> do not send identifiable patient
              information through this site, GitHub issues, or LinkedIn messages. Provome
              is for research use only and does not accept patient data through these
              channels.
            </li>
            <li>
              <strong>Artwork:</strong> the molecular visuals on this site are conceptual
              scientific artwork created for Provome. They are not experimental data or
              validated molecular simulations.
            </li>
            <li>
              <strong>Applicant privacy requests:</strong> contact the founder privately through LinkedIn to request deletion of your application or ask about retention. Do not post applicant details in public GitHub issues.
            </li>
          </ul>
          <div className="reveal" style={{ marginTop: 28 }}>
            <a className="btn btn-primary" href="#/contact">
              Contact page
            </a>{' '}
            <a className="btn btn-ghost" href="#/careers">
              Careers
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
