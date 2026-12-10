export default function Developers() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Developers</span>
          <h1>Ask Provome from the tools you already build with.</h1>
          <p className="lede">
            Provome is building API and MCP integrations that will let AI assistants and research tools submit variant questions and receive cited answers or explained declines. They are not publicly available yet.
          </p>
          <p className="lede">
            <strong>Status:</strong> the API and MCP connector are in development. The examples on this page are illustrative, not a live specification, and no public endpoint exists yet.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Integration</span>
            <h2 className="h2">Two ways in. One evidence standard.</h2>
          </div>
          <div className="grid cols-2 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m8 6-6 6 6 6M16 6l6 6-6 6" /></svg></div>
              <h3 className="h3">API</h3>
              <p>Research tools and pipelines will query the variant-evidence engine programmatically: submit a variant question, and receive a structured result — an answer with its evidence and citations, or a decline with its explanation.</p>
              <p>Because the result is structured, downstream tools can display the citations, log the decline reasoning, or route unanswered questions for human review instead of guessing.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg></div>
              <h3 className="h3">MCP connector</h3>
              <p>Through the MCP connector now in development, AI assistants — Claude and ChatGPT-class tools — will be able to ask Provome variant questions in the course of a conversation and bring back cited answers or explained declines.</p>
              <p>Provome is being built as one plugin for AI directories: a single front door, so assistants connect to one Provome, with one evidence standard, rather than to a collection of separate tools.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section dark-band has-bg">
        <div className="section-bg" aria-hidden="true">
          <img
            src="/provome-website/media/molecule-macro-dark.webp"
            alt=""
            loading="lazy"
            width={1206}
            height={1172}
            style={{ objectPosition: '50% 36%' }}
          />
          <div className="veil veil-dark" />
        </div>
        <span className="art-caption on-dark">Conceptual artwork — not experimental data.</span>
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Illustrative example</span>
            <h2 className="h2">What a question and a result look like.</h2>
            <p className="lede">The example below is illustrative — it shows the shape of an MCP-style tool call and of the two possible results, an answer and a decline. It is not a specification, and no endpoint, key, or package is implied by it.</p>
          </div>
          <div className="codeblock reveal">
            <div><span className="cm">{"// Illustrative MCP-style tool call"}</span></div>
            <div><span className="kw">tool</span>: <span className="st">"provome.ask_variant"</span></div>
            <div>arguments: {"{"}</div>
            <div>&nbsp;&nbsp;<span className="st">"variant"</span>: <span className="st">"ACTB — variant in question"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"question"</span>: <span className="st">"What does the evidence support for this variant?"</span></div>
            <div>{"}"}</div>
            <br />
            <div><span className="cm">{"// Result — answered"}</span></div>
            <div>{"{"}</div>
            <div>&nbsp;&nbsp;<span className="st">"status"</span>: <span className="st">"answered"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"call"</span>: <span className="st">"What the evidence supports, stated plainly"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"evidence"</span>: [<span className="st">"Finding, tied to its source"</span>],</div>
            <div>&nbsp;&nbsp;<span className="st">"citations"</span>: [<span className="st">"Traceable source reference"</span>]</div>
            <div>{"}"}</div>
            <br />
            <div><span className="cm">{"// Result — declined"}</span></div>
            <div>{"{"}</div>
            <div>&nbsp;&nbsp;<span className="st">"status"</span>: <span className="st">"declined"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"searched"</span>: <span className="st">"Sources and evidence considered"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"found"</span>: <span className="st">"Relevant evidence that exists, but is not sufficient"</span>,</div>
            <div>&nbsp;&nbsp;<span className="st">"missing"</span>: <span className="st">"The specific proof required to answer"</span></div>
            <div>{"}"}</div>
          </div>
          <div className="callout reveal">
            <p>Design for both results. A well-built integration treats a decline as a successful, informative response — it carries the searched / found / missing explanation your users need — not as an error to retry until an answer appears.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split reveal">
            <div>
              <span className="eyebrow">Knowledge layer</span>
              <h2 className="h2">Curated knowledge, with provenance.</h2>
              <p className="lede">Provome&apos;s knowledge layer uses curated knowledge objects with provenance — Open Knowledge Format-style Markdown with YAML frontmatter.</p>
              <p>Each object is a readable document, not an opaque record: the knowledge itself in Markdown, and structured frontmatter recording its provenance and trust signals. That makes the curated layer inspectable and reviewable by humans, in the same spirit as the citations attached to every answer.</p>
            </div>
            <div className="visual">
              <ul className="checklist">
                <li>Markdown body — knowledge written to be read</li>
                <li>YAML frontmatter — source and provenance recorded</li>
                <li>Curated layer sits alongside retrieval, not instead of it</li>
                <li>Same traceability standard as retrieved evidence</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section crystal">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Source</span>
            <h2 className="h2">Read the project.</h2>
            <p className="lede">The Provome project is developed in the open on GitHub. The repository is the reference for what the engine does today; this page describes the integration direction at the level the project currently supports.</p>
          </div>
          <div className="reveal">
            <a className="btn btn-primary" href="https://github.com/umeshlinga/provome" target="_blank" rel="noreferrer">github.com/umeshlinga/provome</a>{" "}
            <a className="btn btn-ghost" href="https://github.com/umeshlinga" target="_blank" rel="noreferrer">github.com/umeshlinga</a>
          </div>
        </div>
      </section>
    </>
  );
}
