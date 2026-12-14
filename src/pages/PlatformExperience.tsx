import { useState } from 'react';
import { LiveVideo } from '../components/LiveVideo';
import './PlatformExperience.css';

const media = import.meta.env.BASE_URL + 'media/';
const stages = [
  {
    title: 'Ask',
    headline: 'Start with a precise question.',
    description: 'A researcher asks a specific question about a human rare-disease variant. Direct hosted access and AI assistant integrations are in development.',
    points: ['Human rare-disease variant', 'Specific evidence question', 'Research-use scope'],
    image: 'hero-dna-poster.webp', video: 'hero-dna', position: '56% 50%',
  },
  {
    title: 'Retrieve',
    headline: 'Find evidence behind the variant.',
    description: 'Provome searches its variant-evidence corpus and live sources for evidence relevant to that exact variant and question.',
    points: ['Relevant source records', 'Variant-specific findings', 'Traceable provenance'],
    image: 'molecule-macro.webp', video: 'molecule-macro-live', position: '58% 50%',
  },
  {
    title: 'Verify',
    headline: 'Test the connection between claim and evidence.',
    description: 'Each piece of evidence is checked: does it support the claim being made, does it come from a traceable source, and is it sufficient on its own?',
    points: ['Claim-level support', 'Source traceability', 'Evidence sufficiency'],
    image: 'protein-core.webp', video: 'protein-core-live', position: '50% 46%',
  },
  {
    title: 'Answer or decline',
    headline: 'Let the evidence determine the outcome.',
    description: 'If the evidence holds, Provome answers with citations. If it does not, Provome declines — and explains exactly what was missing.',
    points: ['Supported conclusions', 'Traceable citations', 'Explicit missing proof'],
    image: 'protein-pair.webp', video: 'protein-pair-live', position: '50% 42%',
  },
] as const;

function StageGlyph({ index }: { index: number }) {
  return <span className={'px-glyph px-glyph-' + index} aria-hidden="true"><i/><i/><i/></span>;
}

export function PlatformWorkflow() {
  const [selected, setSelected] = useState(0);
  const active = stages[selected];
  return (
    <section className="section px-workflow" id="platform-workflow" aria-labelledby="platform-workflow-title">
      <div className="wrap">
        <div className="section-head px-workflow-heading">
          <span className="eyebrow">How it works</span>
          <h2 className="h2" id="platform-workflow-title">Ask. Retrieve. Verify. <span className="grad-text">Answer — or decline.</span></h2>
          <p className="lede">Every question passes through the same four steps. There is no shortcut around verification, and no answer without evidence that can be traced back to its source.</p>
        </div>
        <div className="px-stage-nav" role="group" aria-label="Explore the four evidence stages">
          {stages.map((stage, index) => (
            <button className={'px-stage-button' + (selected === index ? ' is-active' : '')} type="button" key={stage.title} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <StageGlyph index={index} />
              <span>{stage.title}</span>
              <span className="px-stage-indicator" aria-hidden="true"/>
            </button>
          ))}
        </div>
        <div className="px-stage-cinema">
          <div className="px-stage-art" aria-hidden="true">
            <LiveVideo key={active.video} webm={media + active.video + '.webm'} mp4={media + active.video + '.mp4'} poster={media + active.image} width={1400} height={800} position={active.position}/>
          </div>
          <div className="px-stage-content" aria-live="polite" aria-atomic="true">
            <span className="px-stage-label">{active.title}</span>
            <h3>{active.headline}</h3>
            <p>{active.description}</p>
            <ul>{active.points.map(point => <li key={point}><span aria-hidden="true"/>{point}</li>)}</ul>
          </div>
          <div className="px-stage-caption">Conceptual artwork — not experimental data.</div>
        </div>
        <div className="px-stage-footer">
          <span>Cite. Verify. Answer. Or decline.</span>
          <div className="px-stage-controls">
            <button type="button" onClick={() => setSelected(i => i - 1)} disabled={selected === 0}>Previous</button>
            <span aria-live="polite">Step {selected + 1} of {stages.length}</span>
            <button type="button" onClick={() => setSelected(i => i + 1)} disabled={selected === stages.length - 1}>Next</button>
          </div>
        </div>
      </div>
    </section>
  );
}

const outcomes = {
  answer: {
    label: 'Evidence supports a claim',
    headline: 'An answer you can check.',
    intro: 'An answer is not a paragraph of confident prose. It is a structured result that a researcher can inspect, verify, and cite in their own work.',
    detail: 'A researcher needs to know not only what Provome concluded, but why — and whether the underlying evidence would hold up to their own review.',
    items: [
      ['The call', 'A clear statement of what the evidence supports for this variant.'],
      ['The evidence', 'Specific findings that support the call, stated plainly.'],
      ['The citations', 'Traceable sources for every claim, so nothing has to be taken on trust.'],
      ['The limits', 'What the evidence does not establish, stated alongside what it does.'],
    ],
  },
  decline: {
    label: 'Evidence is insufficient',
    headline: 'A decline is a map, not a dead end.',
    intro: 'A decline is never a bare “no answer found.” Every decline explains what was searched, what was found, and what proof was missing.',
    detail: 'That explanation tells the researcher where the evidence stands today, and what kind of evidence would need to exist before the question could be answered responsibly.',
    items: [
      ['What was searched', 'The sources and evidence considered for the question.'],
      ['What was found', 'The relevant evidence that did exist, even when it was not enough.'],
      ['What proof was missing', 'The specific gap that prevented a supported answer.'],
    ],
  },
} as const;

export function PlatformOutcomes() {
  const [mode, setMode] = useState<'answer' | 'decline'>('answer');
  const result = outcomes[mode];
  return (
    <section className="section px-outcomes" aria-labelledby="px-outcomes-title">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">The verification gate</span>
          <h2 className="h2" id="px-outcomes-title">Two possible outcomes.<br/>One evidence standard.</h2>
          <p className="lede">Explore the structure of an evidence-backed answer and an explained decline. These are illustrative result formats, not live variant interpretations.</p>
        </div>
        <div className="px-decision">
          <div className="px-decision-visual">
            <div className="px-decision-art" aria-hidden="true">
              <LiveVideo webm={media + 'spheres-live.webm'} mp4={media + 'spheres-live.mp4'} poster={media + 'molecule-spheres.webp'} width={1200} height={780} position="55% 45%"/>
            </div>
            <div className="px-decision-overlay">
              <div className="px-gate" aria-hidden="true"><span/><span/><span/><b>{mode === 'answer' ? '✓' : '…'}</b></div>
              <div className="px-mode-buttons" role="group" aria-label="Choose an illustrative outcome">
                <button type="button" className={mode === 'answer' ? 'is-active' : ''} aria-pressed={mode === 'answer'} onClick={() => setMode('answer')}>Answer</button>
                <button type="button" className={mode === 'decline' ? 'is-active' : ''} aria-pressed={mode === 'decline'} onClick={() => setMode('decline')}>Decline</button>
              </div>
            </div>
            <span className="px-stage-caption">Conceptual artwork — not experimental data.</span>
          </div>
          <div className="px-decision-copy" aria-live="polite" aria-atomic="true">
            <span className={'px-outcome-state ' + mode}><span aria-hidden="true"/>{result.label}</span>
            <h3>{result.headline}</h3>
            <p>{result.intro}</p>
            <div className="px-result-card">
              <div className="px-result-header"><span>Illustrative result format</span><span>Research use only</span></div>
              <dl>{result.items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div>
            <p className="px-result-detail">{result.detail}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
