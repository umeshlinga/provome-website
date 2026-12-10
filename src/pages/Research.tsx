import type { CSSProperties } from 'react';
import { LiveVideo } from '../components/LiveVideo';

export default function Research() {
  return (
    <>
      <section className="page-hero has-side-art">
        <div className="wrap">
          <div className="hero-text">
            <span className="eyebrow">Research</span>
            <h1>Measured by what it refuses to answer.</h1>
            <p className="lede">
              Provome is evaluated on two questions at once: when it answers, is it right — and when it declines, is it right to decline? Both are reported here, with the methodology that produced them.
            </p>
            <p className="lede">Research use only. No clinical or diagnostic claims.</p>
          </div>
        </div>
        <div
          className="side-art"
          style={{ '--art-fade': '#fbfcfe' } as CSSProperties}
          aria-hidden="true"
        >
          <LiveVideo
            webm="/provome-website/media/protein-pair-live.webm"
            mp4="/provome-website/media/protein-pair-live.mp4"
            poster="/provome-website/media/protein-pair.webp"
            width={1194}
            height={716}
            position="50% 44%"
          />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Benchmark</span>
            <h2 className="h2">27,748 evaluated. 27,742 distinct variants.</h2>
            <p className="lede">In Provome&apos;s benchmark evaluation, the engine answered about a third of the variants put to it — and declined the rest. That ratio is the point: the system answers only where the evidence holds.</p>
          </div>
          <div className="stats reveal">
            <div className="stat"><div className="num">27,748</div><div className="label">Evaluations run</div><div className="sub">Over 27,742 distinct variants</div></div>
            <div className="stat"><div className="num">10,373</div><div className="label">Answered</div><div className="sub">Evidence held</div></div>
            <div className="stat"><div className="num">17,375</div><div className="label">Declined</div><div className="sub">Evidence did not hold</div></div>
            <div className="stat"><div className="num">100%</div><div className="label">Decline precision</div><div className="sub">On the gold set</div></div>
          </div>
          <div className="reveal">
            <table className="table">
              <thead><tr><th>Measure</th><th>Result</th><th>What it means</th></tr></thead>
              <tbody>
                <tr><td>Evaluations run</td><td className="num">27,748</td><td>The full benchmark set put to the engine: 27,748 source rows covering 27,742 distinct variants.</td></tr>
                <tr><td>Answered</td><td className="num">10,373</td><td>Questions where the evidence was sufficient and traceable.</td></tr>
                <tr><td>Declined</td><td className="num">17,375</td><td>Questions where the evidence did not support an answer.</td></tr>
                <tr><td>Decline precision (gold set)</td><td className="num">100%</td><td>On the hand-checked gold set, every decline was a correct decline (142/142).</td></tr>
                <tr><td>Accuracy on answered variants (gold set)</td><td className="num">100%</td><td>On the hand-checked gold set, all 81 variants Provome answered were answered correctly (81/81).</td></tr>
                <tr><td>Calibration (ECE)</td><td className="num">0.017</td><td>Expected calibration error for the production no-REVEL model — stated confidence closely matches observed accuracy.</td></tr>
                <tr><td>Production model AUROC (no-REVEL ensemble)</td><td className="num">0.958</td><td>The production model, vus-evidence-agent, uses no REVEL features. A research variant with REVEL scores 0.9705 (not the production model) — and neither figure is the accuracy of the answer gate.</td></tr>
              </tbody>
            </table>
          </div>
          <figure className="reveal" style={{ marginTop: 36 }}>
            <img
              src="/provome-website/media/provome-benchmark-scale.png"
              alt="Chart of the full benchmark: 27,748 evaluations over 27,742 distinct variants, 10,373 answered and 17,375 declined"
              loading="lazy"
              style={{ width: '100%', maxWidth: 760, height: 'auto', display: 'block' }}
            />
            <figcaption className="art-note" style={{ marginTop: 10 }}>
              The full benchmark, canonical no-REVEL run.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section silver has-bg">
        <div className="section-bg" aria-hidden="true">
          <img
            src="/provome-website/media/protein-core.webp"
            alt=""
            loading="lazy"
            width={1206}
            height={1139}
            style={{ objectPosition: '50% 40%' }}
          />
          <div className="veil veil-split" />
        </div>
        <span className="art-caption">Conceptual artwork — not experimental data.</span>
        <div className="wrap">
          <div className="section-head narrow reveal">
            <span className="eyebrow">Methodology</span>
            <h2 className="h2">Frozen first. Judged blind.</h2>
            <p className="lede">The methodology is designed so the results cannot be quietly improved after the fact.</p>
          </div>
          <div className="grid cols-2 reveal">
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg></div>
              <h3 className="h3">Freeze the set before running</h3>
              <p>Evaluation sets are locked before the engine runs on them. The system that is measured is the system as it was at the start of the run — not one adjusted to the questions it turned out to face.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg></div>
              <h3 className="h3">Blind judging</h3>
              <p>Results are judged without knowledge of which outcome the system produced being allowed to soften the standard. An answer is correct or it is not; a decline is warranted or it is not.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></svg></div>
              <h3 className="h3">Decline precision as a headline metric</h3>
              <p>A system can look accurate by answering only easy questions — or look comprehensive by answering everything. Decline precision closes that loophole: it asks whether each refusal was itself correct.</p>
            </article>
            <article className="card">
              <div className="icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 3v18h18" /><path d="M7 15l4-5 3 3 5-7" /></svg></div>
              <h3 className="h3">Calibration, reported</h3>
              <p>Provome reports its expected calibration error (ECE 0.017 for the production no-REVEL model on the benchmark) so that the confidence the system expresses can be compared with how often it is actually right.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="grid cols-2 reveal">
            <article className="card">
              <span className="eyebrow">Gold set</span>
              <h3 className="h3">223 variants, no errors</h3>
              <p>On a gold set of 223 variants, Provome&apos;s answers were correct in all 81 cases it answered (81/81), and its declines were correct in all 142 cases it declined (142/142).</p>
            </article>
            <article className="card">
              <span className="eyebrow">Frozen pilot</span>
              <h3 className="h3">240 real variants, locked before the run</h3>
              <p>In a frozen pilot, 240 real rare-disease variants were locked before the run began. Provome answered 1 — a variant in ACTB, correctly — and gave 0 wrong answers. The other 239 split into 118 never found and 121 found but declined.</p>
              <p>Not all 239 declines were evidence judgments: 118 variants were never found because of a lookup defect, disclosed in full below.</p>
              <p>A pilot that answers once in 240 questions is not a failure of ambition. It is the standard working as designed on real, unselected questions: answer only where the evidence holds.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section silver">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Pilot, in full</span>
            <h2 className="h2">Where the pilot actually failed.</h2>
            <p className="lede">The pilot&apos;s headline — 1 answered, 239 unanswered, 0 wrong — is only honest with its failures itemized. Here they are, separated from the declines the evidence genuinely forced.</p>
          </div>
          <div className="grid cols-3 reveal">
            <article className="card">
              <span className="eyebrow">Retrieval failure</span>
              <h3 className="h3">118 of 240 were never found</h3>
              <p>Of the 240 frozen pilot variants, 118 — about half — could not be found at all: a lookup identifier defect meant the engine could not match them to their records. Those declines were retrieval failures, not evidence judgments. The defect has since been fixed.</p>
            </article>
            <article className="card">
              <span className="eyebrow">Retrieval failure</span>
              <h3 className="h3">The literature rarely connected</h3>
              <p>Across the pilot, 2,368 papers were retrieved and 8 passed relevance. For most variants, the published evidence the engine needs does not exist yet, or is not written in a form retrieval can reach.</p>
            </article>
            <article className="card">
              <span className="eyebrow">Evidence decline</span>
              <h3 className="h3">The rest were genuine declines</h3>
              <p>The remaining declines were the standard working as designed: the engine found the variant, weighed what exists, and the evidence did not support an answer. Retrieval failures and evidence declines are different failures, and they are reported separately here.</p>
            </article>
          </div>
          <figure className="reveal" style={{ marginTop: 36 }}>
            <img
              src="/provome-website/media/provome-pilot-240.png"
              alt="Chart of the 240-variant pilot: 1 answered correctly, 118 never found because of a lookup defect, 121 found but declined, 0 wrong"
              loading="lazy"
              style={{ width: '100%', maxWidth: 760, height: 'auto', display: 'block' }}
            />
            <figcaption className="art-note" style={{ marginTop: 10 }}>
              The 240-variant pilot: 1 answered, 118 never found, 121 found but declined,
              0 wrong.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section crystal">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="eyebrow">Limits</span>
            <h2 className="h2">What we do not claim.</h2>
            <p className="lede">Stating the limits plainly is part of the research, not a disclaimer appended to it.</p>
          </div>
          <ul className="checklist reveal">
            <li>No clinical validation — Provome has not been validated for clinical use.</li>
            <li>No diagnostic use — Provome is not a diagnostic tool and makes no diagnostic claims.</li>
            <li>Research use only — Provome is intended for research use only.</li>
            <li>No claim beyond human rare-disease variants — animal, plant, and drug-discovery lines are frozen and no results are claimed for them.</li>
            <li>No transfer of the model&apos;s AUROC to the answer gate — the production no-REVEL ensemble scores AUROC 0.958, and a research variant with REVEL scores 0.9705 (not the production model); neither figure is presented as the accuracy of Provome&apos;s answers.</li>
            <li>Benchmark results describe the benchmark — performance on these evaluated sets is reported as measured, and is not a promise about any individual future question.</li>
          </ul>
          <div className="reveal">
            <a className="btn btn-primary" href="#/platform">How the platform works</a>{" "}
            <a className="btn btn-ghost" href="https://github.com/umeshlinga/provome" target="_blank" rel="noreferrer">Project repository</a>
          </div>
        </div>
      </section>
    </>
  );
}
