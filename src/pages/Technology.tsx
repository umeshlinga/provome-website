import type { CSSProperties } from 'react';
import { LiveVideo } from '../components/LiveVideo';

export default function Technology() {
  return (
    <>
      <section className="page-hero has-side-art">
        <div className="wrap">
          <div className="hero-text">
            <span className="eyebrow">Technology</span>
            <h1>Built to show its work.</h1>
            <p className="lede">
              Provome&apos;s technology is organized around a simple requirement: every claim in an answer must be tied to its source, and the system must know when the evidence is not enough.
            </p>
          </div>
        </div>
        <div
          className="side-art"
          style={{ '--art-fade': '#fbfcfe' } as CSSProperties}
          aria-hidden="true"
        >
          <LiveVideo
            webm="/provome-website/media/spheres-live.webm"
            mp4="/provome-website/media/spheres-live.mp4"
            poster="/provome-website/media/molecule-spheres.webp"
            width={1206}
            height={1165}
            position="50% 38%"
          />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Four pillars</span>
            <h2 className="h2">The parts that make an answer trustworthy.</h2>
            <p className="lede">Retrieval, analysis, traceability, and uncertainty handling are not features added on top of a model. They are the architecture.</p>
          </div>
          <div className="grid cols-2 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg></div>
              <h3 className="h3">1. Scientific evidence retrieval</h3>
              <p>Provome searches a large variant-evidence corpus, supplemented by live sources. Retrieval is specific to the variant and the question asked — not a general summary of a gene or a disease area.</p>
              <p>The corpus is built for precise evidence retrieval: a broad evidence base, searched precisely, so that both supporting and insufficient evidence can be recognized for what they are.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3v4M16 3v4M8 17v4M16 17v4M3 8h4M3 16h4M17 8h4M17 16h4" /><rect x="8" y="8" width="8" height="8" rx="1" /></svg></div>
              <h3 className="h3">2. Genomic evidence analysis</h3>
              <p>Retrieved evidence is analyzed in genomic context: what is known about this variant, what kind of evidence it is, and whether it actually bears on the question being asked.</p>
              <p>Evidence that is merely adjacent — about a nearby variant, a related gene, or a similar condition — is not treated as evidence for this variant.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" /><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" /></svg></div>
              <h3 className="h3">3. Citation traceability</h3>
              <p>Every claim in an answer is tied to its source. A researcher can follow any statement back to the evidence it rests on and judge that evidence for themselves.</p>
              <p>Traceability is what separates an evidence-grounded answer from a plausible one. If a claim cannot be traced, it does not belong in the answer.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="M12 8v4M12 16h.01" /></svg></div>
              <h3 className="h3">4. Uncertainty handling — the decline gate</h3>
              <p>When the evidence is insufficient, conflicting, or untraceable, the decline gate stops the answer. Provome declines and explains what was searched, what was found, and what proof was missing.</p>
              <p>This is the pillar the others exist to serve. A system that cannot say &ldquo;the evidence is not there&rdquo; cannot be trusted when it says that it is.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section silver has-bg">
        <div className="section-bg" aria-hidden="true">
          <img
            src="/provome-website/media/molecule-macro.webp"
            alt=""
            loading="lazy"
            width={1206}
            height={1172}
            style={{ objectPosition: '50% 42%' }}
          />
          <div className="veil veil-split" />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
        <div className="wrap">
          <div className="split reveal">
            <div>
              <span className="eyebrow">The evidence layer</span>
              <h2 className="h2">A corpus, plus live sources.</h2>
              <p className="lede">Variant knowledge changes. A static snapshot, however large, goes stale — so Provome combines retrieval over a large variant-evidence corpus with live sources at question time.</p>
              <p>Alongside retrieval, Provome maintains a curated knowledge layer: knowledge objects with provenance, written in an Open Knowledge Format-style structure of Markdown and YAML. Each object records where its knowledge came from, so curated knowledge carries the same traceability standard as retrieved evidence.</p>
            </div>
            <div className="visual glassy">
              <ul className="checklist">
                <li>Retrieval scoped to the exact variant and question</li>
                <li>Live sources checked alongside the corpus</li>
                <li>Curated knowledge objects with recorded provenance</li>
                <li>Every claim tied to its source — no unattributed statements</li>
                <li>Insufficient evidence recognized as a result, not a failure</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">The underlying model</span>
            <h2 className="h2">Named precisely, credited precisely.</h2>
            <p className="lede">Provome&apos;s pipeline includes an underlying variant-effect model, vus-evidence-agent. The production configuration — a no-REVEL ensemble, the configuration Provome actually serves — scores AUROC 0.958 on its own evaluation. A research variant with REVEL scores 0.9705 (not the production model).</p>
          </div>
          <div className="callout violet reveal">
            <p>That AUROC belongs to the underlying variant-effect model — not to the answer gate. The gate is judged by different measures: whether its answers are correct, and whether its declines are correct. Those results are reported on the Research page, separately and on their own terms.</p>
          </div>
          <p className="reveal">Keeping those measures separate is part of the technology, not a footnote to it. A strong underlying model does not by itself make an answer trustworthy; the verification and decline steps are what connect model output to evidence a researcher can check.</p>
        </div>
      </section>

      <section className="section crystal">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Design choices</span>
            <h2 className="h2">Restraint as an engineering decision.</h2>
          </div>
          <div className="grid cols-3 reveal">
            <article className="card">
              <h3 className="h3">One domain, held well</h3>
              <p>Human rare-disease variants only. Animal, plant, and drug-discovery lines are frozen, so the evidence standard is proven in one domain first.</p>
            </article>
            <article className="card">
              <h3 className="h3">Decline is a first-class output</h3>
              <p>The decline path is designed, measured, and reported — not treated as an error state. Its precision is a headline metric, not a footnote.</p>
            </article>
            <article className="card">
              <h3 className="h3">Evaluation sets locked before testing</h3>
              <p>Evaluation sets are locked before a run begins, so results describe the system as it was — not a system tuned to the test. See the methodology on the Research page.</p>
            </article>
          </div>
          <div className="reveal">
            <a className="btn btn-violet" href="#/research">Read the research</a>{" "}
            <a className="btn btn-ghost" href="#/developers">For developers</a>
          </div>
        </div>
      </section>
    </>
  );
}
