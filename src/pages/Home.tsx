import { Suspense, lazy, useMemo, type CSSProperties } from 'react';
import { VisualBand } from '../components/VisualBand';
import { LiveVideo } from '../components/LiveVideo';
import { SceneBoundary } from '../components/SceneBoundary';
import { supportsWebGL } from '../three/webgl';

const MEDIA = '/provome-website/media';

const EvidenceNetworkScene = lazy(() =>
  import('../three/EvidenceNetwork').then((m) => ({ default: m.EvidenceNetworkScene })),
);

function ArrowUpRight() {
  return (
    <svg
      className="btn-arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

const CHIPS = [
  {
    label: 'Genomics',
    icon: (
      <>
        <path d="M8 3v18M16 3v18" />
        <path d="M8 7.5h8M8 12h8M8 16.5h8" />
      </>
    ),
  },
  {
    label: 'Proteomics',
    icon: (
      <>
        <circle cx="7" cy="7" r="2.5" />
        <circle cx="17" cy="9" r="2.1" />
        <circle cx="10.5" cy="17" r="2.3" />
        <path d="M9.2 8.3 14.9 8.9M8.1 9.3l1.2 5.2M15.3 10.8l-3.2 4" />
      </>
    ),
  },
  {
    label: 'Multi-omics',
    icon: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 13.5 9 5 9-5" />
      </>
    ),
  },
  {
    label: 'Evidence-based AI',
    icon: (
      <>
        <path d="M11 4c.6 3.9 1.7 5 5.6 5.6-3.9.6-5 1.7-5.6 5.6-.6-3.9-1.7-5-5.6-5.6C9.3 9 10.4 7.9 11 4Z" />
        <path d="M18.5 14.5c.3 1.9.8 2.4 2.7 2.7-1.9.3-2.4.8-2.7 2.7-.3-1.9-.8-2.4-2.7-2.7 1.9-.3 2.4-.8 2.7-2.7Z" />
      </>
    ),
  },
];

function Hero() {
  return (
    <section className="hero" aria-label="Provome introduction">
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow plain">Scientific AI for Life Sciences</span>
          <h1 className="display">
            Turn biological data into verifiable <span className="violet-text">knowledge.</span>
          </h1>
          <p className="lede">
            {'Provome is an AI platform for genomics and '}
            <br className="lede-break" />
            molecular research, built on real scientific evidence.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#/platform">
              Try Provome
              <ArrowUpRight />
            </a>
            <a className="btn btn-ghost" href="#/technology">
              Explore Technology
            </a>
          </div>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <img
          src="/provome-website/media/hero-dna-mockup.webp"
          alt=""
          loading="eager"
          width={594}
          height={390}
        />
      </div>
      <div className="wrap hero-chips">
        <div className="chips-bar">
          {CHIPS.map((c) => (
            <span className="chip" key={c.label}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {c.icon}
              </svg>
              {c.label}
            </span>
          ))}
        </div>
        <p className="art-note" style={{ marginTop: 12 }}>
          Today, Provome works on human variant evidence — the genomics of rare disease.
          Proteomics and multi-omics are future directions.
        </p>
      </div>
    </section>
  );
}

function Foundation() {
  return (
    <section className="section foundation" aria-label="A new foundation for biological discovery">
      <div className="wrap">
        <div className="split foundation-split">
          <div className="reveal">
            <h2 className="h2">A new foundation for biological discovery.</h2>
            <p className="lede foundation-lede" style={{ marginTop: 6 }}>
              {'From raw data to reliable insights, Provome combines '}
              <br className="lede-break" />
              AI with trusted scientific evidence to accelerate research.
            </p>
          </div>
          <figure className="foundation-card reveal">
            <img
              src="/provome-website/media/foundation-protein-mockup.webp"
              alt="Conceptual artwork of protein surfaces rendered in light blue and lavender"
              loading="lazy"
              width={515}
              height={130}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function Benchmark() {
  return (
    <section className="section silver has-side-art" aria-label="Benchmark record">
      <div className="wrap">
        <div className="side-content">
          <div className="section-head reveal">
            <span className="eyebrow">The benchmark record</span>
            <h2 className="h2">Measured, not promised.</h2>
            <p className="lede">
              Every number below comes from a documented run of the system, judged against answers
              fixed in advance. The full methodology is on the Research page.
            </p>
          </div>
          <div className="stats side-stats reveal">
            <div className="stat">
              <div className="num">27,748</div>
              <div className="label">Evaluations run</div>
              <div className="sub">27,742 distinct variants</div>
            </div>
            <div className="stat">
              <div className="num">
                100<em>%</em>
              </div>
              <div className="label">Accuracy on the gold set — every answered variant correct</div>
              <div className="sub">
                81 of 81 answered correctly; 10,373 answered of 27,748 evaluated on the full
                benchmark (27,742 distinct variants).
              </div>
            </div>
            <div className="stat">
              <div className="num">
                100<em>%</em>
              </div>
              <div className="label">Decline precision on the gold set</div>
              <div className="sub">
                142 of 142 declines correct; 17,375 declines on the full benchmark — every
                decline was a question the evidence could not support.
              </div>
            </div>
            <div className="stat">
              <div className="num">0.017</div>
              <div className="label">Calibration error (ECE) — production no-REVEL model</div>
              <div className="sub">
                On the canonical benchmark, predicted confidence closely matched observed
                accuracy (expected calibration error 0.017).
              </div>
            </div>
          </div>
          <div className="callout reveal" style={{ marginTop: 26 }}>
            <strong>The gold set:</strong> on a hand-checked set of 223 variants, Provome answered 81
            and got all 81 right — and declined 142, every one correctly. The production model
            behind the gate (vus-evidence-agent, a no-REVEL ensemble) scores AUROC 0.958; a
            research variant with REVEL scores 0.9705 (not the production model). The gate above
            the model decides whether an answer may be given at all.
          </div>
        </div>
      </div>
      <div
        className="side-art"
        style={{ '--art-fade': '#f5f7fa' } as CSSProperties}
        aria-hidden="true"
      >
        <LiveVideo
          webm={`${MEDIA}/protein-core-live.webm`}
          mp4={`${MEDIA}/protein-core-live.mp4`}
          poster={`${MEDIA}/protein-core-glow.webp`}
          width={1206}
          height={1139}
          position="50% 46%"
        />
      </div>
      <span className="art-caption">Conceptual artwork — not experimental data.</span>
    </section>
  );
}

function Workflow() {
  return (
    <section className="section has-side-art" aria-label="How Provome works">
      <div className="wrap">
        <div className="side-content">
        <div className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="h2">A question goes in. Evidence decides what comes out.</h2>
        </div>
        <div className="principle-pill reveal" aria-label="Core principle">
          <span>Cite.</span>
          <span>Verify.</span>
          <span>Answer.</span>
          <span className="decline">Or decline.</span>
        </div>
        <div className="steps side-steps reveal">
          <div className="step">
            <div className="step-num">Step 01 — Ask</div>
            <h3 className="h3">Ask about a variant</h3>
            <p>
              A scientist, or an AI assistant through the Provome plugin now in development,
              asks what is known about a human variant.
            </p>
          </div>
          <div className="step">
            <div className="step-num">Step 02 — Retrieve</div>
            <h3 className="h3">Gather the evidence</h3>
            <p>
              Provome searches its curated evidence corpus and live scientific sources for
              everything that bears on that variant.
            </p>
          </div>
          <div className="step">
            <div className="step-num">Step 03 — Verify</div>
            <h3 className="h3">Check every claim</h3>
            <p>
              Each candidate claim is traced to its source and weighed. Weak, conflicting or
              missing evidence stops here — it does not get rounded up into an answer.
            </p>
          </div>
          <div className="step">
            <div className="step-num">Step 04 — Answer or decline</div>
            <h3 className="h3">Answer, or decline honestly</h3>
            <p>
              A supported answer arrives with its citations. An unsupported one arrives as a
              decline that maps what is missing — a map, not a dead end.
            </p>
          </div>
        </div>
        </div>
      </div>
      <div
        className="side-art"
        style={{ '--art-fade': '#ffffff' } as CSSProperties}
        aria-hidden="true"
      >
        <LiveVideo
          webm={`${MEDIA}/dna-live.webm`}
          mp4={`${MEDIA}/dna-live.mp4`}
          poster={`${MEDIA}/dna-glass-mono.webp`}
          width={1180}
          height={643}
          position="64% 50%"
        />
      </div>
      <span className="art-caption">Conceptual artwork — not experimental data.</span>
    </section>
  );
}

function Pilot() {
  // The 3D scene is decoration. If WebGL is unavailable it must never
  // mount — the static poster stands in its place.
  const webglOk = useMemo(() => supportsWebGL(), []);
  return (
    <section className="section silver" aria-label="The frozen pilot">
      <div className="wrap">
        <div className="split">
          <div className="reveal">
            <span className="eyebrow">The frozen pilot</span>
            <h2 className="h2" style={{ marginTop: 14 }}>
              240 variants. Locked before the run. One answer.
            </h2>
            <p className="lede" style={{ marginTop: 16 }}>
              We froze 240 real rare-disease variants before the system saw any of them — no
              cherry-picking, no tuning on the test. Provome answered exactly one, in ACTB, and it
              was right. It got zero wrong. Of the other 239, 118 were never found by the
              lookup and 121 were found but declined — each outcome on the record.
            </p>
            <ul className="checklist">
              <li>118 variants were never found by the lookup — a defect we found, fixed, and disclosed.</li>
              <li>For most of the rest, the published evidence simply does not exist yet: 2,368 papers pulled, 8 passed relevance.</li>
              <li>A system that would rather say nothing than say something wrong is the whole point.</li>
            </ul>
            <p style={{ marginTop: 18 }}>
              Not all 239 declines were evidence judgments: 118 variants were never found
              because of a lookup defect, disclosed in full on the Research page.
            </p>
            <div style={{ marginTop: 28 }}>
              <a className="btn btn-violet" href="#/research">
                See how we test
              </a>
            </div>
          </div>
          <div className="visual reveal" aria-label="Evidence network visualization">
            {webglOk ? (
              <SceneBoundary
                fallback={
                  <img
                    src="/provome-website/media/hero-dna-poster.webp"
                    alt=""
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                }
              >
                <Suspense
                  fallback={
                    <img
                      src="/provome-website/media/hero-dna-poster.webp"
                      alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  }
                >
                  <EvidenceNetworkScene />
                </Suspense>
              </SceneBoundary>
            ) : (
              <img
                src="/provome-website/media/hero-dna-poster.webp"
                alt=""
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
            <p
              className="art-note"
              style={{ position: 'absolute', left: 16, bottom: 10, margin: 0 }}
            >
              Conceptual artwork: an evidence network, not experimental data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Mission() {
  return (
    <section className="section crystal" aria-label="Mission">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">Why Provome exists</span>
          <h2 className="h2">Science does not need faster answers. It needs answers it can check.</h2>
          <p className="lede">
            A confident wrong answer costs more than no answer: the next experiment gets built on
            it. Provome is built on the opposite instinct — evidence before answers, and a decline
            that teaches you something when the evidence is not there.
          </p>
        </div>
        <div className="grid cols-3 reveal">
          <article className="card">
            <h3 className="h3">Grounded in sources</h3>
            <p>
              Every answer is tied to the specific evidence behind it, so a scientist can check
              the claim instead of trusting the model.
            </p>
          </article>
          <article className="card">
            <h3 className="h3">Honest about limits</h3>
            <p>
              The decline is a first-class result. It explains what was searched, what was found,
              and what proof was missing.
            </p>
          </article>
          <article className="card">
            <h3 className="h3">Focused on rare disease</h3>
            <p>
              Provome works on human rare-disease variants, where the evidence is thinnest and a
              wrong answer travels furthest.
            </p>
          </article>
        </div>
        <div className="reveal" style={{ marginTop: 34, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          <a className="btn btn-primary" href="#/company">
            About the company
          </a>
          <a className="btn btn-ghost" href="#/developers">
            Build with the plugin
          </a>
        </div>
        <p className="art-note reveal" style={{ marginTop: 26 }}>
          Research use only. No clinical or diagnostic claims.
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Foundation />
      <VisualBand
        src="/provome-website/media/protein-pair.webp"
        width={1194}
        height={716}
        label="Conceptual artwork: two protein surfaces rendered in blue and white"
        top="#ffffff"
        bottom="#f5f7fa"
        position="50% 46%"
        live={{
          webm: `${MEDIA}/protein-pair-live.webm`,
          mp4: `${MEDIA}/protein-pair-live.mp4`,
        }}
      />
      <Benchmark />
      <VisualBand
        src="/provome-website/media/molecule-macro-dark.webp"
        width={1206}
        height={1172}
        label="Conceptual artwork: a glass molecule rendered in deep blue"
        top="#f5f7fa"
        bottom="#ffffff"
        position="50% 42%"
        live={{
          webm: `${MEDIA}/molecule-macro-live.webm`,
          mp4: `${MEDIA}/molecule-macro-live.mp4`,
        }}
      />
      <Workflow />
      <VisualBand
        src="/provome-website/media/protein-complexes.webp"
        width={1206}
        height={670}
        label="Conceptual artwork: protein complexes rendered in blue and white"
        top="#ffffff"
        bottom="#f5f7fa"
        position="50% 50%"
        live={{
          webm: `${MEDIA}/complexes-live.webm`,
          mp4: `${MEDIA}/complexes-live.mp4`,
        }}
      />
      <Pilot />
      <VisualBand
        src="/provome-website/media/protein-core-glow.webp"
        width={1206}
        height={1139}
        label="Conceptual artwork: a protein surface with a glowing blue core"
        top="#f5f7fa"
        bottom="#eef3ff"
        position="50% 44%"
        live={{
          webm: `${MEDIA}/protein-core-live.webm`,
          mp4: `${MEDIA}/protein-core-live.mp4`,
        }}
      />
      <Mission />
      <SignatureClose />
    </>
  );
}

/**
 * The signature close: the living DNA at full width, and over it the
 * principle the whole page has been walking toward. The last thing a
 * visitor feels before the footer. The clip is the same one that turns
 * beside the workflow steps — the page opens its story with evidence
 * and closes it with the helix still turning.
 */
function SignatureClose() {
  return (
    <section className="signature-close" aria-label="Cite. Verify. Answer. Or decline.">
      <LiveVideo
        webm={`${MEDIA}/dna-live.webm`}
        mp4={`${MEDIA}/dna-live.mp4`}
        poster={`${MEDIA}/dna-glass-mono.webp`}
        width={1180}
        height={643}
        position="50% 50%"
      />
      <div className="signature-veil" aria-hidden="true" />
      <div className="signature-copy">
        <p className="signature-line">
          Cite. Verify. Answer. <span className="violet-text">Or decline.</span>
        </p>
        <p className="signature-sub">Evidence before answers.</p>
      </div>
      <span className="art-caption">Conceptual artwork — not experimental data.</span>
    </section>
  );
}
