import type { CSSProperties } from 'react';
import { LiveVideo } from '../components/LiveVideo';
import { PlatformWorkflow, PlatformOutcomes } from './PlatformExperience';

export default function Platform() {
  return (
    <>
      <section className="page-hero has-side-art px-hero">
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
            <div className="px-hero-actions">
              <button className="btn btn-primary" type="button" onClick={() => document.getElementById('platform-workflow')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>Explore the workflow</button>
              <a className="btn btn-ghost" href="#/research">View research</a>
            </div>
            <div className="px-hero-status">
              <div className="px-status-item"><strong>Available today</strong><span>Evidence engine &amp; benchmark</span></div>
              <div className="px-status-item"><strong>In development</strong><span>Hosted access &amp; AI integrations</span></div>
            </div>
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

      <PlatformWorkflow />
      <PlatformOutcomes />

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
              <p>The planned plugin is intended to let researchers ask variant questions inside the AI assistant they already use.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></div>
              <h3 className="h3">Same standard, everywhere</h3>
              <p>Both planned interfaces will use the same retrieval and verification steps, including the decline gate.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <h3 className="h3">Citations travel with the answer</h3>
              <p>The planned integration will carry evidence and citations with each answer so researchers can check the reasoning.</p>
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
