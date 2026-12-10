import { useRef, type FormEvent } from 'react';
import { LOCATION, roleBySlug, teamName } from '../data/roles';

const GENERAL_TITLE = 'General Application';

/** Q2 for a general application, where no single role's scenario applies. */
const GENERAL_SCENARIO =
  'Pick the part of Provome\u2019s work \u2014 the evidence engine, the benchmark, the corpus, the plugin, or the product \u2014 where your skills would do the most good. Describe the first problem you would take on there, and how you would know whether you had solved it.';

const Q1_LABEL =
  'The hardest evidence problem \u2014 Describe the hardest evidence problem you have personally worked on. Name the data, the numbers, and the exact point where the evidence stopped being able to support the answer people wanted. What did you do?';

const Q3_LABEL =
  'Saying no \u2014 Tell us about a time you told a team, a PI, or a customer that the evidence was not there, when they wanted an answer. What did you actually say, and what happened next?';

const QUESTIONS_INTRO =
  'Please answer in your own words and use concrete examples from your own work.';

export default function CareerApply({ slug }: { slug: string }) {
  const subjectRef = useRef<HTMLInputElement>(null);
  const isGeneral = slug === 'general';
  const role = isGeneral ? undefined : roleBySlug(slug);

  if (!isGeneral && !role) {
    return (
      <section className="section">
        <div className="wrap">
          <h1 className="h2">That role could not be found.</h1>
          <p className="lede">
            It may have closed, or the link may be wrong. Everything currently open is on
            the careers page.
          </p>
          <p style={{ marginTop: 24 }}>
            <a className="btn btn-primary" href="#/careers">
              See all open roles
            </a>
          </p>
        </div>
      </section>
    );
  }

  const title = isGeneral ? GENERAL_TITLE : role!.title;
  const scenario = isGeneral ? GENERAL_SCENARIO : role!.scenario;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const form = e.currentTarget;
    for (const input of Array.from(form.querySelectorAll<HTMLInputElement>('input[type="file"]'))) {
      const file = input.files?.[0];
      if (file && (file.size > 5_000_000 || !/\.(pdf|docx?)$/i.test(file.name))) {
        e.preventDefault();
        input.setCustomValidity('Choose a PDF, DOC or DOCX file no larger than 5 MB.');
        input.reportValidity();
        return;
      }
    }
    const name = String(new FormData(form).get('Full name') ?? '').trim();
    if (subjectRef.current) {
      subjectRef.current.value = `Application \u2014 ${title}${name ? ` \u2014 ${name}` : ''}`;
    }
  };

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="crumb">
            <a href="#/careers">Careers</a>
            {role && (
              <>
                <span aria-hidden="true"> / </span>
                {teamName(role.team)}
                <span aria-hidden="true"> / </span>
                <a href={`#/careers/${role.slug}`}>{role.title}</a>
              </>
            )}
          </p>
          <span className="eyebrow" style={{ marginTop: 18 }}>
            Apply
          </span>
          <h1>{title}</h1>
          <div className="role-facts">
            {role && <span className="fact-chip">{teamName(role.team)}</span>}
            <span className="fact-chip">Full-time</span>
            <span className="fact-chip">{LOCATION}</span>
          </div>
          <p className="lede" style={{ marginTop: 26 }}>
            This is the whole application. There is no other portal and no form after this
            one. Your answers go directly to the founder, who reads the questions first.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <form
            className="apply-form"
            action="https://formsubmit.co/umesh.linga25@gmail.com"
            method="POST"
            encType="multipart/form-data"
            onSubmit={onSubmit}
          >
            <input type="hidden" name="_subject" ref={subjectRef} defaultValue="" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input
              type="hidden"
              name="_next"
              value="https://umeshlinga.github.io/provome-website/#/careers/thanks"
            />
            <input
              type="text"
              name="_honey"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="form-section">
              <span className="eyebrow">Your details</span>
              <h2 className="h2 role-h2">Who you are</h2>
              <div style={{ marginTop: 30 }}>
                <div className="field">
                  <label htmlFor="f-name">Full name *</label>
                  <input id="f-name" type="text" name="Full name" required autoComplete="name" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="f-email">Email *</label>
                    <input
                      id="f-email"
                      type="email"
                      name="Email"
                      required
                      autoComplete="email"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="f-phone">Phone *</label>
                    <input
                      id="f-phone"
                      type="tel"
                      name="Phone"
                      required
                      autoComplete="tel"
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-linkedin">LinkedIn or portfolio URL</label>
                  <input id="f-linkedin" type="url" name="LinkedIn" placeholder="https://" />
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="f-location">Current location (city, state) *</label>
                    <input id="f-location" type="text" name="Location" required />
                  </div>
                  <div className="field">
                    <label htmlFor="f-role">Current or most recent role</label>
                    <input id="f-role" type="text" name="Current role" />
                  </div>
                </div>
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="f-years">Years of relevant experience *</label>
                    <select id="f-years" name="Years of experience" required defaultValue="">
                      <option value="" disabled>
                        Select…
                      </option>
                      <option value="0–1">0–1</option>
                      <option value="2–3">2–3</option>
                      <option value="4–5">4–5</option>
                      <option value="6–9">6–9</option>
                      <option value="10+">10+</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="f-auth">Are you currently authorized to work in the United States? *</label>
                    <select id="f-auth" name="Authorized to work in US" required defaultValue="">
                      <option value="" disabled>
                        Select…
                      </option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="f-sponsorship">Will you now or in the future require employment visa sponsorship? *</label>
                  <select id="f-sponsorship" name="Will require sponsorship" required defaultValue="">
                    <option value="" disabled>
                      Select…
                    </option>
                    <option value="Yes">Yes</option>
                    <option value="No">No</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="form-section">
              <span className="eyebrow">Your documents</span>
              <h2 className="h2 role-h2">Resume and cover letter</h2>
              <div style={{ marginTop: 30 }}>
                <div className="field">
                  <label htmlFor="f-resume">Resume *</label>
                  <input
                    id="f-resume"
                    type="file"
                    name="Resume"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => e.currentTarget.setCustomValidity('')}
                    required
                  />
                  <p className="hint">PDF preferred. Maximum file size: 5 MB</p>
                </div>
                <div className="field">
                  <label htmlFor="f-cover-letter">Cover letter</label>
                  <input
                    id="f-cover-letter"
                    type="file"
                    name="Cover letter"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => e.currentTarget.setCustomValidity('')}
                  />
                </div>
                <div className="field">
                  <label htmlFor="f-cover-note">Cover note</label>
                  <textarea id="f-cover-note" name="Cover note" rows={4} />
                </div>
              </div>
            </div>

            <div className="form-section">
              <span className="eyebrow">Three questions</span>
              <h2 className="h2 role-h2">In your own words</h2>
              <p className="lede" style={{ marginTop: 18 }}>
                {QUESTIONS_INTRO}
              </p>
              <div style={{ marginTop: 30 }}>
                <div className="field">
                  <label htmlFor="q1">{Q1_LABEL}</label>
                  <textarea
                    id="q1"
                    name="Q1 hardest evidence problem"
                    rows={6}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="q2">{`Scenario \u2014 ${scenario}`}</label>
                  <textarea id="q2" name="Q2 role scenario" rows={6} required />
                </div>
                <div className="field">
                  <label htmlFor="q3">{Q3_LABEL}</label>
                  <textarea id="q3" name="Q3 saying no" rows={6} required />
                </div>
              </div>
            </div>

            <div className="confirm-check">
              <input
                id="f-confirm"
                type="checkbox"
                name="Own work confirmation"
                value="Confirmed"
                required
              />
              <label htmlFor="f-confirm">
                I confirm these answers are my own work and describe my own experience.
              </label>
            </div>

            <div className="callout" style={{ marginBottom: 26 }}>
              <p>
                <strong>How your application is handled.</strong> Your answers and resume
                are sent to Provome&rsquo;s founder by email through FormSubmit, a
                form-delivery service, and are used only to evaluate your application.
                Applications are not posted publicly or sold. FormSubmit processes the submission. See the <a href="#/privacy">privacy notice</a> for deletion requests. Do not include patient
                information or any data you do not own.
              </p>
            </div>

            <button type="submit" className="btn btn-primary">
              Submit application
            </button>
            <p className="dim-note">
              Your resume and answers are emailed to Provome&rsquo;s founder. Nothing is
              posted publicly.
            </p>
          </form>
        </div>
      </section>
    </>
  );
}

export function CareerThanks() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <span className="eyebrow">Careers</span>
          <h1>Application received.</h1>
          <p className="lede">
            Thank you. Your application has been sent to Provome&rsquo;s founder, who reads
            the question answers first. If your evidence holds up, you will hear back by
            email.
          </p>
          <p style={{ marginTop: 26 }}>
            <a className="btn btn-ghost" href="#/careers">
              Back to careers
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
