import CinematicJourney from './CinematicJourney';
import './ApprovedHero.css';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { supportsWebGL, prefersReducedMotion } from '../three/webgl';

const HeroScene = lazy(() =>
  import('../three/HeroScene').then((m) => ({ default: m.HeroScene })),
);
const EvidenceNetworkScene = lazy(() =>
  import('../three/EvidenceNetwork').then((m) => ({ default: m.EvidenceNetworkScene })),
);

function useHeroMode() {
  const [mode, setMode] = useState<{ video: boolean; webgl: boolean }>({
    video: false,
    webgl: false,
  });
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(conn?.saveData);
    setMode({
      video: !reduced && !saveData,
      webgl: !reduced && supportsWebGL(),
    });
  }, []);
  return mode;
}

function Hero() {
  const { video, webgl } = useHeroMode();
  const scrollRef = useRef(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = heroRef.current?.offsetHeight ?? window.innerHeight;
      scrollRef.current = Math.min(1, Math.max(0, window.scrollY / (h * 1.15)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pause the cinematic layer when the hero is off-screen.
  useEffect(() => {
    const v = videoRef.current;
    const hero = heroRef.current;
    if (!v || !hero || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            v.play().catch(() => undefined);
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.05 },
    );
    io.observe(hero);
    return () => io.disconnect();
  }, [video]);

  return (
    <section className="hero approved-hero" ref={heroRef} aria-label="Provome introduction">
      <div className="hero-media" aria-hidden="true">
        {video ? (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/provome-website/media/hero-dna-poster.webp"
          >
            <source src="/provome-website/media/hero-dna.webm" type="video/webm" />
            <source src="/provome-website/media/hero-dna.mp4" type="video/mp4" />
          </video>
        ) : (
          <img
            className="poster"
            src="/provome-website/media/hero-dna-poster.webp"
            alt=""
            loading="eager"
          />
        )}
      </div>
      {webgl && (
        <div className="hero-scene" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroScene scrollRef={scrollRef} />
          </Suspense>
        </div>
      )}
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">SCIENTIFIC AI FOR LIFE SCIENCES</span>
          <h1 className="display">
            Turn biological data<br /> into verifiable<br /> <span className="grad-text">knowledge.</span>
          </h1>
          <p className="lede">
            Provome answers questions about human rare-disease variants only when the evidence
            behind the answer holds up. When it does not, Provome declines — and explains exactly
            what was searched, what was found, and what proof was missing.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#/platform">
              Explore the platform
            </a>
            <a className="btn btn-ghost" href="#/research">
              Read the research
            </a>
          </div>
          <div className="hero-principle" aria-label="Core principle">
            <span>Cite.</span>
            <span>Verify.</span>
            <span>Answer.</span>
            <span className="decline">Or decline.</span>
          </div>
          <p className="art-note">
            The film and molecular visuals on this page are conceptual scientific artwork created
            for Provome. They are not experimental data or validated molecular simulations.
          </p>
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true">
        Scroll
      </div>
    </section>
  );
}

function Benchmark() {
  return (
    <section className="section" aria-label="Benchmark record">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow green">The benchmark record</span>
          <h2 className="h2">Measured, not promised.</h2>
          <p className="lede">
            Every number below comes from a documented run of the system, judged against answers
            fixed in advance. The full methodology is on the Research page.
          </p>
        </div>
        <div className="stats reveal">
          <div className="stat">
            <div className="num">27,742</div>
            <div className="label">Variants evaluated in the public benchmark</div>
          </div>
          <div className="stat">
            <div className="num">
              92.1<em>%</em>
            </div>
            <div className="label">Accuracy on the variants the system chose to answer</div>
            <div className="sub">10,359 answered of 27,742 evaluated.</div>
          </div>
          <div className="stat">
            <div className="num">
              100<em>%</em>
            </div>
            <div className="label">Decline precision on the benchmark</div>
            <div className="sub">
              17,383 declines — every decline was a question the evidence could not support.
            </div>
          </div>
          <div className="stat">
            <div className="num">0.0248</div>
            <div className="label">Calibration error (ECE)</div>
            <div className="sub">When Provome states a confidence, the confidence means it.</div>
          </div>
        </div>
        <div className="callout reveal" style={{ marginTop: 26 }}>
          <strong>The gold set:</strong> on a hand-checked set of 223 variants, Provome answered 81
          and got all 81 right — and declined 142, every one correctly. The underlying variant-effect
          model (vus-evidence-agent) scores AUROC 0.9705; the gate above it decides whether an
          answer may be given at all.
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  return (
    <section className="section silver" aria-label="How Provome works">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="eyebrow">How it works</span>
          <h2 className="h2">A question goes in. Evidence decides what comes out.</h2>
        </div>
        <div className="steps reveal">
          <div className="step">
            <div className="step-num">Step 01 — Ask</div>
            <h3 className="h3">Ask about a variant</h3>
            <p>
              A scientist, or an AI assistant through the Provome plugin, asks what is known about
              a human variant.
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
    </section>
  );
}

function Pilot() {
  return (
    <section className="section" aria-label="The frozen pilot">
      <div className="wrap">
        <div className="split">
          <div className="reveal">
            <span className="eyebrow green">The frozen pilot</span>
            <h2 className="h2" style={{ marginTop: 14 }}>
              240 variants. Locked before the run. One answer.
            </h2>
            <p className="lede" style={{ marginTop: 16 }}>
              We froze 240 real rare-disease variants before the system saw any of them — no
              cherry-picking, no tuning on the test. Provome answered exactly one, in ACTB, and it
              was right. It got zero wrong. The other 239 were declined, each with its reason on
              the record.
            </p>
            <ul className="checklist">
              <li>118 variants were never found by the lookup — a defect we found, fixed, and disclosed.</li>
              <li>For most of the rest, the published evidence simply does not exist yet: 2,368 papers pulled, 8 passed relevance.</li>
              <li>A system that would rather say nothing than say something wrong is the whole point.</li>
            </ul>
            <div style={{ marginTop: 28 }}>
              <a className="btn btn-violet" href="#/research">
                See how we test
              </a>
            </div>
          </div>
          <div className="visual reveal" aria-label="Evidence network visualization">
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
          <article className="card green">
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
      <section className="approved-intro"><div><h2>A new foundation for biological discovery.</h2><p>From scientific questions to traceable evidence, Provome is built to support verifiable research.</p><a href="#/technology">Explore technology ↗</a></div><img src="https://provome.higgsfield.app/assets/molecular.webp" alt="Conceptual glass molecular artwork" /></section>
      <Benchmark />
      <Workflow />
      <Pilot />
      <Mission />
      <CinematicJourney />
    </>
  );
}
