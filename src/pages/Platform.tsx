import type { CSSProperties } from 'react';
import { LiveVideo } from '../components/LiveVideo';

export default function Platform() {
  return (
    <>
      <section className="page-hero has-side-art">
        <div className="wrap">
          <div className="hero-text">
            <span className="eyebrow">Platform</span>
            <h1>Evidence before answers.</h1>
            <p className="lede">
              Provome is an evidence-grounded scientific AI for human rare-disease variants. It answers a variant question only when the evidence behind it holds — and declines, with an explanation, when it does not.
            </p>
            <p className="lede">
              What is live today is the evidence engine and its public benchmark; the hosted product surfaces below are in development.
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
            poster="/provome-website/media/protein-complexes-diagonal.webp"
            width={1206}
            height={670}
            position="50% 42%"
          />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">How it works</span>
            <h2 className="h2">Ask. Retrieve. Verify. Answer — or decline.</h2>
            <p className="lede">Every question passes through the same four steps. There is no shortcut around verification, and no answer without evidence that can be traced back to its source.</p>
          </div>
          <div className="steps reveal">
            <div className="step">
              <div className="step-num">Step 01</div>
              <h3 className="h3">Ask</h3>
              <p>A researcher asks a specific question about a human rare-disease variant — through Provome directly, or through an AI assistant connected to Provome.</p>
            </div>
            <div className="step">
              <div className="step-num">Step 02</div>
              <h3 className="h3">Retrieve</h3>
              <p>Provome searches its variant-evidence corpus and live sources for evidence relevant to that exact variant and question.</p>
            </div>
            <div className="step">
              <div className="step-num">Step 03</div>
              <h3 className="h3">Verify</h3>
              <p>Each piece of evidence is checked: does it support the claim being made, does it come from a traceable source, and is it sufficient on its own?</p>
            </div>
            <div className="step">
              <div className="step-num">Step 04</div>
              <h3 className="h3">Answer or decline</h3>
              <p>If the evidence holds, Provome answers with citations. If it does not, Provome declines — and explains exactly what was missing.</p>
            </div>
          </div>
          <div className="callout reveal">
            <p><strong>Our principle:</strong> Cite. Verify. Answer. Or decline.</p>
          </div>
        </div>
      </section>

      <section className="section silver">
        <div className="wrap">
          <div className="split reveal">
            <div>
              <span className="eyebrow">When Provome answers</span>
              <h2 className="h2">An answer you can check.</h2>
              <p className="lede">An answer is not a paragraph of confident prose. It is a structured result that a researcher can inspect, verify, and cite in their own work.</p>
              <p>That structure matters because variant interpretation is consequential work. A researcher needs to know not only what Provome concluded, but why — and whether the underlying evidence would hold up to their own review.</p>
            </div>
            <div>
              <ul className="checklist">
                <li><strong>The call</strong> — a clear statement of what the evidence supports for this variant.</li>
                <li><strong>The evidence</strong> — the specific findings that support the call, stated plainly.</li>
                <li><strong>The citations</strong> — traceable sources for every claim, so nothing has to be taken on trust.</li>
                <li><strong>The limits</strong> — what the evidence does not establish, stated alongside what it does.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split reveal">
            <div>
              <ul className="checklist">
                <li><strong>What was searched</strong> — the sources and evidence considered for the question.</li>
                <li><strong>What was found</strong> — the relevant evidence that did exist, even when it was not enough.</li>
                <li><strong>What proof was missing</strong> — the specific gap that prevented a supported answer.</li>
              </ul>
            </div>
            <div>
              <span className="eyebrow">When Provome declines</span>
              <h2 className="h2">A decline is a map, not a dead end.</h2>
              <p className="lede">A decline is never a bare &ldquo;no answer found.&rdquo; Every decline explains what was searched, what was found, and what proof was missing.</p>
              <p>That explanation is useful work in itself. It tells the researcher where the evidence stands today, and what kind of evidence would need to exist before the question could be answered responsibly.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section crystal has-bg">
        <div className="section-bg" aria-hidden="true">
          <img
            src="/provome-website/media/protein-complexes.webp"
            alt=""
            loading="lazy"
            width={1206}
            height={670}
            style={{ objectPosition: '50% 46%' }}
          />
          <div className="veil veil-split-crystal" />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
        <div className="wrap">
          <div className="section-head narrow reveal">
            <span className="eyebrow">One front door</span>
            <h2 className="h2">One Provome plugin for AI assistants.</h2>
            <p className="lede">Provome is being built as a single plugin — one front door for AI directories and assistants — rather than a scattering of separate tools. New capabilities slot inside that one plugin, so a researcher always knows where the evidence-grounded answer comes from.</p>
          </div>
          <div className="grid cols-3 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8z" /></svg></div>
              <h3 className="h3">Ask in context</h3>
              <p>Variant questions can be asked from inside the AI assistant a researcher already uses, without switching tools or losing the thread of their work.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></div>
              <h3 className="h3">Same standard, everywhere</h3>
              <p>Whether the question arrives directly or through an assistant, it passes through the same retrieval and verification steps — and the same willingness to decline.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <h3 className="h3">Citations travel with the answer</h3>
              <p>An answer delivered through an assistant carries its evidence and citations with it. The reasoning can be checked wherever the answer is read.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Scope</span>
            <h2 className="h2">Focused, on purpose.</h2>
            <p className="lede">Provome focuses on human rare-disease variants only. Other lines of work — animal, plant, and drug-discovery applications — are frozen, so that the evidence standard can be held in one domain before it is claimed anywhere else.</p>
          </div>
          <div className="reveal">
            <a className="btn btn-primary" href="#/research">See the research</a>{" "}
            <a className="btn btn-ghost" href="#/technology">How the technology works</a>
          </div>
          <div className="callout reveal">
            <p>Research use only. No clinical or diagnostic claims.</p>
          </div>
        </div>
      </section>
    </>
  );
}
