export default function Privacy() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Privacy</span>
          <h1>Privacy, stated plainly.</h1>
          <p className="lede">
            This site is a static website. It sets no tracking cookies and runs no
            analytics or advertising trackers.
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
              analytics or advertising trackers. It has no accounts and no sign-ups. The
              hosting provider, GitHub Pages, keeps standard server logs — for example,
              IP addresses — as any web host does.
            </li>
            <li>
              <strong>Job applications:</strong> the application form on the careers pages
              is processed by FormSubmit, a form-delivery service, which receives the
              fields and files an applicant submits solely to deliver them to the
              founder&rsquo;s inbox. Applications are kept in the founder&rsquo;s mailbox
              for the hiring process and used only to evaluate the applicant for the role
              they applied for. Applications are not posted publicly or sold. Applicants can request deletion privately through the founder’s LinkedIn messages; do not post personal information in GitHub issues.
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
              <strong>Questions:</strong> privacy questions reach us through the routes on
              the Contact page — a GitHub issue or a LinkedIn message.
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
