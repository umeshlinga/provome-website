export default function Contact() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Contact</span>
          <h1>Get in touch.</h1>
          <p className="lede">
            Provome is developed in the open. The fastest route to us is a GitHub issue on the project repositories, or a message on LinkedIn.
          </p>
          <p className="lede">Research use only. No clinical or diagnostic claims.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid cols-2 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg></div>
              <h3 className="h3">GitHub</h3>
              <p>Questions about the engine, the benchmark, or the research — open an issue on the project repositories. That is the fastest route, and it keeps the discussion where other researchers can find it.</p>
              <p>
                <a className="btn btn-primary" href="https://github.com/umeshlinga" target="_blank" rel="noreferrer">github.com/umeshlinga</a>
              </p>
              <p>
                <a href="https://github.com/umeshlinga/provome" target="_blank" rel="noreferrer">github.com/umeshlinga/provome</a>
              </p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg></div>
              <h3 className="h3">LinkedIn</h3>
              <p>For conversations that are not a GitHub issue — research collaboration, questions about Provome&apos;s direction, or anything else — send a message on LinkedIn.</p>
              <p>
                <a className="btn btn-violet" href="https://www.linkedin.com/in/umesh-linga-aa8321293" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section silver">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Before you write</span>
            <h2 className="h2">What helps us help you.</h2>
          </div>
          <ul className="checklist reveal">
            <li><strong>For a variant question:</strong> include the variant and the exact question you are asking. Specific questions get specific answers — or specific, explained declines.</li>
            <li><strong>For a technical question:</strong> a GitHub issue on the relevant repository, with what you tried and what you observed.</li>
            <li><strong>For everything else:</strong> a LinkedIn message is the right channel.</li>
            <li><strong>Patient information:</strong> never send identifiable patient information through GitHub issues or LinkedIn messages. Those channels are public or semi-public, and Provome does not accept patient data through them.</li>
          </ul>
          <div className="callout reveal">
            <p>There is no general contact form on this site — GitHub issues and LinkedIn messages are read directly, and they are the routes that reach us fastest. Job applications are the one exception: they are submitted through the application form on each role page under Careers, which delivers them to the founder by email.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Intended use</span>
            <h2 className="h2">Research use only.</h2>
            <p className="lede">Provome is intended for research use only. No clinical or diagnostic claims are made, and Provome is not a diagnostic tool. Please keep that scope in mind when you get in touch about using it.</p>
          </div>
          <div className="reveal">
            <a className="btn btn-primary" href="#/research">Read the research</a>{" "}
            <a className="btn btn-ghost" href="#/platform">Explore the platform</a>
          </div>
        </div>
      </section>
    </>
  );
}
