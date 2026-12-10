import { VisualBand } from '../components/VisualBand';

export default function Company() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Company</span>
          <h1>A company built around a refusal to guess.</h1>
          <p className="lede">
            Provome builds evidence-grounded scientific AI for human rare-disease variants — software that answers only when the evidence holds, and says so plainly when it does not.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid cols-2 reveal">
            <article className="card">
              <span className="eyebrow">Mission</span>
              <h3 className="h3">Evidence before answers</h3>
              <p>Our mission is to make scientific AI worthy of the questions researchers ask it. For rare-disease variants — where evidence is scarce, scattered, and easy to overstate — that means a system that retrieves real evidence, verifies it, cites it, and declines when the proof is not there.</p>
            </article>
            <article className="card">
              <span className="eyebrow">Vision</span>
              <h3 className="h3">A standard other systems are measured against</h3>
              <p>Our vision is a research ecosystem where &ldquo;the evidence does not support an answer yet&rdquo; is a normal, respected output of scientific software — reported, measured, and improved in the open — rather than a failure to be hidden behind confident prose.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section silver">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Why rare disease</span>
            <h2 className="h2">Where evidence discipline matters most.</h2>
            <p className="lede">Rare-disease variant questions are exactly the questions where a fluent, unsupported answer does the most harm — and where an honest decline, with a map of what is missing, does real good.</p>
          </div>
          <div className="grid cols-3 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg></div>
              <h3 className="h3">Evidence is scarce</h3>
              <p>For many rare-disease variants, the published evidence is thin. A system that answers anyway is inventing confidence the literature does not contain.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></div>
              <h3 className="h3">Stakes are personal</h3>
              <p>Behind every variant question is a family looking for an explanation. That is a reason for more rigor in how evidence is handled — not for faster, looser answers.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <h3 className="h3">Gaps are information</h3>
              <p>A decline that names the missing proof tells researchers where the field&apos;s evidence ends. Collected over many questions, those gaps are a map of what science still needs to do.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">What we are building</span>
            <h2 className="h2">One arc: from scattered evidence to a checkable answer.</h2>
            <p className="lede">Provome is being built in a deliberate order. Each layer exists because the layer above it cannot be trusted without it.</p>
          </div>
          <div className="grid cols-2 reveal">
            <article className="card">
              <span className="eyebrow">01 — The corpus</span>
              <h3 className="h3">An evidence base with provenance</h3>
              <p>A large variant-evidence corpus and a curated layer of knowledge objects — every item carrying where it came from, under what license, and how far it can be trusted. Evidence without provenance is just text.</p>
            </article>
            <article className="card">
              <span className="eyebrow">02 — The engine</span>
              <h3 className="h3">Retrieval, verification, and the decline gate</h3>
              <p>The engine retrieves evidence specific to a variant, analyses it in genomic context, traces every claim to its source, and applies a verification gate: when the evidence is not enough, the answer is a decline with the missing proof named.</p>
            </article>
            <article className="card">
              <span className="eyebrow">03 — The front door</span>
              <h3 className="h3">One plugin for AI assistants</h3>
              <p>All of it will reach scientists through a single plugin front door for AI assistants, now in development — one place where a variant question gets a cited answer or an explained decline, instead of a confident paragraph.</p>
            </article>
            <article className="card">
              <span className="eyebrow">04 — The proof</span>
              <h3 className="h3">A public benchmark and a live pilot</h3>
              <p>A frozen, public benchmark the company is measured against, and a pilot in which real scientists run real variant questions through the engine in live sessions. Expansion waits for that evidence — not the other way round.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split reveal">
            <div>
              <span className="eyebrow">Founder</span>
              <h2 className="h2">Founded and built by Umesh Linga.</h2>
              <p className="lede">Provome was founded and built by Umesh Linga, a bioinformatics scientist and AI/ML engineer based in Indianapolis, Indiana.</p>
              <p>Provome grew out of hands-on work in bioinformatics and scientific AI: building the retrieval, verification, and decline machinery directly, freezing evaluation sets before running them, and judging the results blind. The company&apos;s standard — cite, verify, answer, or decline — is the standard its founder built the engine to.</p>
            </div>
            <div className="visual">
              <ul className="checklist">
                <li>Bioinformatics scientist and AI/ML engineer</li>
                <li>Based in Indianapolis, Indiana</li>
                <li>Builder of the Provome engine and its benchmark</li>
              </ul>
              <p>
                <a className="btn btn-ghost" href="https://github.com/umeshlinga" target="_blank" rel="noreferrer">GitHub</a>{" "}
                <a className="btn btn-ghost" href="https://www.linkedin.com/in/umesh-linga-aa8321293" target="_blank" rel="noreferrer">LinkedIn</a>
              </p>
            </div>
          </div>
          <blockquote className="founder-note reveal">
            <p>
              I am a bioinformatics scientist. I have spent five years inside variant
              pipelines, watching tools answer everything with the same confidence, right or
              wrong. I started Provome to build the thing I could not find: a system that
              shows its evidence, and declines when the evidence is not there.
            </p>
            <cite>— Umesh Linga, Founder</cite>
          </blockquote>
        </div>
      </section>

      <section className="section silver">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Principles</span>
            <h2 className="h2">The rules the company runs under.</h2>
            <p className="lede">The same doctrine that governs the product governs the company. They are listed here so anyone — a researcher, a partner, a future colleague — can hold us to them.</p>
          </div>
          <div className="grid cols-2 reveal">
            <article className="card">
              <span className="eyebrow">01</span>
              <h3 className="h3">Evidence before answers</h3>
              <p>Nothing goes out — no answer, no claim, no number about ourselves — until the evidence under it can be shown.</p>
            </article>
            <article className="card">
              <span className="eyebrow">02</span>
              <h3 className="h3">Cite. Verify. Answer. Or decline.</h3>
              <p>An answer is the third step, not the first, and the fourth step is always available. A decline, explained, is a result — not a failure.</p>
            </article>
            <article className="card">
              <span className="eyebrow">03</span>
              <h3 className="h3">Freeze the test before you run it</h3>
              <p>Evaluation sets are fixed before the run and judged blind. The benchmark is a public, falsifiable commitment — it can prove us wrong, and that is its job.</p>
            </article>
            <article className="card">
              <span className="eyebrow">04</span>
              <h3 className="h3">Show your work</h3>
              <p>Claims carry their sources, numbers carry their method, and a decline carries a map of what was searched, what was found, and what proof was missing.</p>
            </article>
          </div>
          <div className="reveal" style={{ marginTop: 36 }}>
            <a className="btn btn-primary" href="#/careers">Work under these rules</a>
          </div>
        </div>
      </section>

      <VisualBand
        src="/provome-website/media/molecule-spheres.webp"
        width={1206}
        height={1165}
        label="Conceptual artwork: glass molecule spheres in blue and silver"
        top="#f5f7fa"
        bottom="#eef3ff"
        position="50% 40%"
        live={{
          webm: '/provome-website/media/spheres-live.webm',
          mp4: '/provome-website/media/spheres-live.mp4',
        }}
      />

      <section className="section crystal">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">How we work</span>
            <h2 className="h2">Foundation first. Evidence before expansion.</h2>
            <p className="lede">Provome focuses on human rare-disease variants only. Animal, plant, and drug-discovery lines are frozen. The work now is evidence-gathering with real variant questions and closing the benchmark — depth in one domain before breadth across many.</p>
          </div>
          <div className="callout reveal">
            <p><strong>Cite. Verify. Answer. Or decline.</strong> That is the product, the research method, and the company principle — in that order, every time.</p>
          </div>
          <div className="reveal">
            <a className="btn btn-primary" href="#/research">See the evidence</a>{" "}
            <a className="btn btn-ghost" href="#/contact">Get in touch</a>
          </div>
        </div>
      </section>
    </>
  );
}
