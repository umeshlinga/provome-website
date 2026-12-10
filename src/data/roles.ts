/**
 * Open roles at Provome.
 *
 * Every role here is real work the company actually does: the variant
 * evidence engine, the curated corpus and its knowledge objects, the
 * MCP plugin front door, the benchmark and pilot programmes, and the
 * platform underneath them. Nothing on this page promises salary,
 * benefits, funding, or team size — Provome has set none of those
 * publicly, and inventing them would break the company's own rule:
 * evidence before answers.
 */

export type Team = {
  id: string;
  name: string;
  blurb: string;
};

export type Role = {
  slug: string;
  team: string;
  title: string;
  summary: string;
  workOn: string[];
  bring: string[];
  responsibilities: string[];
  qualifications: string[];
  preferred: string[];
  scenario: string;
};

export const LOCATION = 'Indianapolis, IN · Remote (US)';
export const APPLY_EMAIL = 'umesh.linga25@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/umesh-linga-aa8321293';

export const ABOUT_PROVOME =
  'Provome is the evidence layer for biology. Its engine answers genetic-variant questions with citations, or declines with reasons, and its public benchmark reports accuracy, calibration, and decline precision together. The company is built on one rule: evidence before answers.';

export const WHY_PROVOME: string[] = [
  'Provome is an early-stage company. There is no large team, no layers, and no hiding: the work you do is the product, and you will work directly with the founder.',
  'Real responsibility from the first week: the standard you set is the standard the company is measured by.',
  'Remote within the US, organised around Indianapolis, with work judged on evidence, not on hours.',
  'We do not list salary or benefits here, because the company has not set them publicly and inventing them would break our own rule. Compensation is discussed directly and honestly with the founder during the process.',
];

export const EQUAL_OPPORTUNITY =
  'Provome is an equal opportunity employer. We consider every qualified applicant without regard to race, colour, religion, sex, national origin, age, disability, or any other protected characteristic, and we judge applications on the evidence of the work.';

export const TEAMS: Team[] = [
  {
    id: 'science',
    name: 'Science',
    blurb:
      'The people who decide what counts as evidence — and who defend every answer, and every decline, the engine gives.',
  },
  {
    id: 'ai-ml',
    name: 'AI & Machine Learning',
    blurb:
      'The people who build the agents that retrieve and reason over evidence, and the evaluations that keep them honest.',
  },
  {
    id: 'engineering',
    name: 'Engineering',
    blurb:
      'The people who build the platform the science runs on: pipelines, products, and the data foundations beneath them.',
  },
  {
    id: 'design',
    name: 'Design',
    blurb:
      'The people who make evidence legible — interfaces where a scientist can see exactly what an answer rests on.',
  },
];

export const ROLES: Role[] = [
  {
    slug: 'bioinformatics-scientist',
    team: 'science',
    title: 'Bioinformatics Scientist',
    summary:
      'Own the scientific quality of the variant evidence engine: what it retrieves, how it weighs evidence, and when it must decline.',
    workOn: [
      'The variant evidence engine itself — how evidence for a human rare-disease variant is retrieved, analysed in genomic context, and weighed before any answer is given.',
      'The boundary between evidence that bears on a variant and evidence that is merely adjacent to it — a nearby variant, a related gene, a similar condition — and encode that boundary so the system respects it.',
      'The benchmark and the frozen pilot: evaluation sets fixed before a run, results judged blind, and declines audited with the same rigour as answers.',
      'Failure analysis. When the engine answers wrongly or declines wrongly, you find out why, and the finding goes on the record.',
    ],
    bring: [
      'Deep working experience in bioinformatics and variant interpretation — you have read primary variant evidence and know what strong and weak evidence look like.',
      'Fluency with the public evidence ecosystem (ClinVar, literature, curated databases) and a healthy suspicion of all of it.',
      'Enough computational skill to work directly with the engine and its evaluations — Python and the standard genomics toolkit.',
      'The instinct this company is built on: you would rather say "the evidence is not there" than produce a confident answer that cannot be checked.',
    ],
    responsibilities: [
      'Own the scientific standard for variant evidence: review engine answers and declines, and sign off on their quality.',
      'Define evidence inclusion and weighting rules for the engine, and document the reasoning behind each rule.',
      'Lead failure analysis on wrong answers and wrong declines; write the findings into the record and drive the fixes.',
      'Design and maintain the frozen evaluation sets and blind judging behind the benchmark and the pilot.',
      'Review new evidence sources for scientific validity before they enter the corpus.',
      'Represent the science in pilot conversations with research labs.',
    ],
    qualifications: [
      'An M.S. or Ph.D. in bioinformatics, computational biology, genomics, or a related field, or equivalent experience.',
      'Several years working with human variant data in research or clinical settings.',
      'Working knowledge of ACMG/AMP variant interpretation frameworks and of ClinVar.',
      'Proficiency in Python and the standard genomics toolkit, including the VCF ecosystem.',
      'A track record of variant judgements you can defend from primary evidence.',
    ],
    preferred: [
      'Experience with rare-disease diagnostics or undiagnosed-disease programmes.',
      'Experience designing or running benchmark evaluations.',
      'Familiarity with the licensing terms of curated resources such as OMIM, HGMD, and COSMIC.',
    ],
    scenario:
      'A variant has two conflicting ClinVar submissions, one Pathogenic and one VUS, and a predictor score that disagrees with both. Walk through, step by step, how you would reach a judgement, and state exactly what would make you decline to judge it at all.',
  },
  {
    slug: 'computational-biologist-variant-evidence',
    team: 'science',
    title: 'Computational Biologist, Variant Evidence',
    summary:
      'Build the analyses that turn scattered variant evidence into a judgement a researcher can trace back to its sources.',
    workOn: [
      'Evidence analysis pipelines: given a variant and a question, assemble what is actually known — and represent what is not known just as explicitly.',
      'The gold set and the benchmark: hand-checked variant judgements that the whole company is measured against, maintained to a standard you would defend line by line.',
      'Calibration work — when the system states a confidence, checking that the confidence means what it says, and fixing it when it does not.',
      'The decline map: patterns in what the evidence base cannot yet answer, turned into a picture of where the field\u2019s evidence ends.',
    ],
    bring: [
      'A strong computational biology background with real variant-analysis work behind it — pipelines you built and results you can explain.',
      'Care with statistics: calibration, error rates, and the difference between a model being confident and being right.',
      'Experience with genomic data formats, public variant resources, and reproducible analysis (versioned code, frozen inputs, documented runs).',
      'A taste for measurement over opinion — you settle arguments with a frozen test set, not with seniority.',
    ],
    responsibilities: [
      'Build and maintain the evidence analysis pipelines that assemble variant evidence into traceable judgements.',
      'Maintain the gold set: hand-check judgements, resolve disagreements, and document each decision.',
      'Run calibration analyses on system confidence, and report where confidence and accuracy diverge.',
      'Produce the decline map: recurring patterns in the questions evidence cannot answer, with causes classified.',
      'Write reproducible analyses, versioned code on frozen inputs, that others can re-run to the same result.',
    ],
    qualifications: [
      'An M.S. or Ph.D. in computational biology, bioinformatics, statistics, or a related field, or equivalent experience.',
      'Experience building variant analysis pipelines end to end.',
      'Strong applied statistics: calibration, error rates, and confidence in practice, not just in coursework.',
      'Proficiency in Python and reproducible analysis practice: versioned code, frozen inputs, documented runs.',
    ],
    preferred: [
      'Experience constructing gold-standard or reference evaluation sets.',
      'Familiarity with ClinVar, gnomAD, and predictor score resources.',
      'Public or published reproducible analyses that others have re-run.',
    ],
    scenario:
      'A pipeline you maintain starts disagreeing with its own previous results on the same frozen input. Take us through how you would find the cause, in the order you would actually check things, and how you would prove the fix.',
  },
  {
    slug: 'genomics-evidence-curator',
    team: 'science',
    title: 'Genomics Evidence Curator',
    summary:
      'Build and guard the curated knowledge layer: verified knowledge objects whose provenance a scientist can inspect.',
    workOn: [
      'The curated knowledge layer: knowledge objects built from primary sources, each carrying its provenance — where the claim came from, under what licence, and how much it can be trusted.',
      'Source and licence review: deciding which evidence sources the engine may rely on, and documenting the terms under which each is used.',
      'Curation quality: spot-checks, blind re-judgement of curated items, and an honest error log when curation gets something wrong.',
      'The gap between the live literature and the curated layer — what new evidence should be promoted into it, and what should stay out.',
    ],
    bring: [
      'Experience curating genomic or biomedical knowledge — variant databases, gene–disease validity work, or literature curation — with provenance discipline.',
      'A precise reader\u2019s eye: you notice when a paper\u2019s abstract claims more than its data shows.',
      'Working familiarity with structured knowledge formats and the patience to keep metadata honest.',
      'Comfort saying "not yet verified" about your own work, and meaning it as a quality standard rather than a delay.',
    ],
    responsibilities: [
      'Curate knowledge objects from primary sources, each with its provenance, licence, and trust level recorded.',
      'Review candidate evidence sources and record the terms under which each may be used.',
      'Run curation quality checks, spot-checks and blind re-judgement, and maintain the curation error log.',
      'Track new literature and promote verified evidence into the curated layer on a regular cycle.',
      'Flag claims whose sources do not support them, and hold them out of the layer until they are resolved.',
    ],
    qualifications: [
      'A degree in genetics, molecular biology, bioinformatics, or a related field, or equivalent curation experience.',
      'Experience curating variant or gene–disease evidence in a database, laboratory, or clinical setting.',
      'Knowledge of ClinVar standards and ACMG/AMP interpretation frameworks.',
      'Meticulous record-keeping: provenance and versioning discipline in everything you touch.',
    ],
    preferred: [
      'Experience with ClinGen-style gene–disease validity curation.',
      'Familiarity with structured knowledge formats and metadata standards.',
      'Literature triage experience at volume.',
    ],
    scenario:
      'A widely used database entry rests on a paper whose data does not support the claim in its abstract. What do you do with that entry, what do you record, and who do you tell?',
  },
  {
    slug: 'ai-ml-engineer-llm-agents-rag',
    team: 'ai-ml',
    title: 'AI/ML Engineer, LLM Agents & RAG',
    summary:
      'Build the agent front door: the plugin through which AI assistants ask Provome for evidence — and learn to decline.',
    workOn: [
      'The single plugin front door for AI assistants (Claude, ChatGPT, Codex and other MCP clients): one door through which an assistant asks a variant question and receives a cited answer — or an explained decline.',
      'Retrieval over the evidence corpus and live sources: ranking, relevance filtering, and the plumbing that keeps adjacent evidence out of an answer.',
      'Agent behaviour under the company rule — cite, verify, answer, or decline. A decline is a designed output with a reason attached, never a bare refusal.',
      'The connection layer to other makers\u2019 tools in the ecosystem, one integration at a time, without absorbing their work into ours.',
    ],
    bring: [
      'Production experience with LLM systems: retrieval-augmented generation, agent orchestration, tool use, and the failure modes of each.',
      'Real MCP or plugin integration work, or the demonstrated ability to build to a protocol spec precisely.',
      'Evaluation habits: you have measured an LLM system against a frozen set and reported the bad numbers alongside the good ones.',
      'Respect for the domain: the output of your system lands in front of scientists, and a fluent wrong answer is the one result we do not ship.',
    ],
    responsibilities: [
      'Build and maintain the MCP plugin through which AI assistants query Provome for evidence.',
      'Own retrieval quality: ranking, relevance filtering, and keeping adjacent evidence out of answers.',
      'Implement answer-or-decline behaviour in the agent layer, with a stated reason attached to every decline.',
      'Evaluate agent changes against frozen sets before release, and report regressions when they appear.',
      'Build ecosystem integrations one at a time, to protocol spec, without absorbing other makers\' work.',
    ],
    qualifications: [
      'Experience shipping LLM applications in production: retrieval-augmented generation, agents, and tool use.',
      'Strong Python and API engineering.',
      'Experience evaluating LLM systems against fixed test sets, and reporting the bad numbers too.',
      'A working understanding of retrieval ranking and relevance failure modes.',
    ],
    preferred: [
      'MCP (Model Context Protocol) implementation experience.',
      'Experience with scientific or biomedical language data.',
      'Open-source agent or RAG work that can be reviewed.',
    ],
    scenario:
      'Your retrieval system keeps returning evidence about a nearby variant instead of the variant actually asked about, and the answers read confidently. How do you detect this class of failure, and how do you stop it without breaking what works?',
  },
  {
    slug: 'research-engineer-ml-evaluation',
    team: 'ai-ml',
    title: 'Research Engineer, ML Evaluation',
    summary:
      'Own the measurement culture: frozen benchmarks, blind judging, and the numbers the company publishes about itself.',
    workOn: [
      'The public benchmark: its frozen evaluation sets, its scoring, and the discipline that the test is fixed before the run — never tuned to afterwards.',
      'Blind judging workflows, including citation-fidelity checks: does the evidence cited actually support the claim it is attached to?',
      'Decline precision and calibration as first-class metrics, reported next to accuracy in every evaluation the company runs.',
      'The pilot measurement programme: real variant questions from real scientists, run live, with the hesitation and failure logs reviewed before anything expands.',
    ],
    bring: [
      'Experience designing evaluations for ML or LLM systems — you know how a benchmark leaks, and how to catch it.',
      'Statistical care: confidence, calibration, and error analysis are your native language.',
      'The engineering skill to build evaluation harnesses that other people can re-run and get the same numbers.',
      'A publisher\u2019s honesty: the benchmark is a public, falsifiable commitment, and you are comfortable being measured by it.',
    ],
    responsibilities: [
      'Own the public benchmark: its frozen sets, its scoring code, and its release discipline.',
      'Build blind judging workflows, including citation-fidelity checks on answered items.',
      'Track and report decline precision, calibration, and accuracy together in every evaluation.',
      'Run the pilot measurement programme and maintain its hesitation and failure logs.',
      'Publish evaluation methodology so outside researchers can reproduce the numbers.',
    ],
    qualifications: [
      'Experience designing evaluations for ML or LLM systems.',
      'Strong statistics and experimental design.',
      'The engineering skill to build evaluation harnesses in Python that others can re-run.',
      'Experience with blind review or adjudication workflows.',
    ],
    preferred: [
      'Benchmark design experience, including leakage and contamination control.',
      'Citation-fidelity or factuality evaluation experience.',
      'Public evaluation reports or methodology write-ups.',
    ],
    scenario:
      'A model update improves benchmark accuracy by four points overnight, and nobody changed the model. List what you would check, in order, before believing the number.',
  },
  {
    slug: 'software-engineer-platform',
    team: 'engineering',
    title: 'Software Engineer, Platform',
    summary:
      'Build the platform the evidence engine runs on: corpus infrastructure, knowledge storage, and the services behind the plugin.',
    workOn: [
      'The platform beneath the engine: services that hold a multi-million-record evidence corpus and serve it to retrieval, curation, and evaluation workloads.',
      'The curated knowledge layer\u2019s infrastructure: structured knowledge objects with provenance and trust signals, versioned and inspectable.',
      'Locked-down pilot infrastructure: file intake (documents, archives, images), result delivery, access logging, and storage where who saw what is always answerable.',
      'Reliability of the whole path — a scientist\u2019s question should never fail for an infrastructure reason we could have caught.',
    ],
    bring: [
      'Solid backend engineering: you have built and run services, storage, and data infrastructure that other people depended on.',
      'Care with access control and audit trails — you think about who can see what, and you log it.',
      'Comfort across the stack of a small company: some days it is an API, some days it is a storage migration, some days it is a queue that will not drain.',
      'A foundation-first instinct: you fix the basement before building on top of it, and you say so when the basement is the problem.',
    ],
    responsibilities: [
      'Build and operate the services that store and serve the multi-million-record evidence corpus.',
      'Own access control and audit logging across pilot and corpus infrastructure.',
      'Maintain the knowledge-object storage layer: versioned, inspectable, and backed up.',
      'Monitor the reliability of the question-to-answer path and fix infrastructure failures at the root.',
      'Keep deployment and recovery procedures documented and tested.',
    ],
    qualifications: [
      'Experience building and operating backend services in production.',
      'Strong work with databases and storage for large datasets.',
      'Access control, audit logging, and security-minded design as habits, not afterthoughts.',
      'Proficiency in at least one service language, Python, Go, or TypeScript.',
    ],
    preferred: [
      'Experience with scientific data platforms or research computing.',
      'Infrastructure as code and observability tooling.',
      'Experience behind MCP or plugin service backends.',
    ],
    scenario:
      'The corpus doubles in size and query latency triples in the same week. Walk through how you would find the true bottleneck, what you would change first, and what you would deliberately not change.',
  },
  {
    slug: 'software-engineer-product-full-stack',
    team: 'engineering',
    title: 'Software Engineer, Product (Full Stack)',
    summary:
      'Build the surfaces scientists touch: the dossier a question produces, the result a lab receives, the page you are reading.',
    workOn: [
      'The product surfaces of Provome: the result dossier a variant question produces — answer or decline, with the evidence laid out so a scientist can judge it in minutes.',
      'The pilot experience for research labs: submitting real questions in the formats labs actually have, and receiving a result file they can act on.',
      'This website and the public face of the benchmark — the company\u2019s evidence, presented so it can be checked.',
      'Instrumentation with restraint: knowing how the product is used, without turning scientists into a metrics funnel.',
    ],
    bring: [
      'Full-stack product engineering: you have shipped interfaces and the services behind them, end to end.',
      'An eye for scientific users: dense information, presented calmly, with nothing important hidden behind a tooltip.',
      'Accessibility and performance as defaults, not tickets — keyboard paths, reduced motion, and pages that stay fast on ordinary hardware.',
      'Ownership of the whole surface: if a scientist cannot tell what an answer rests on, that is a product bug, and it is yours.',
    ],
    responsibilities: [
      'Build the result dossier interface: answers and declines with evidence inspectable claim by claim.',
      'Build the pilot submission and delivery experience for research labs.',
      'Maintain the public website and benchmark pages to the site\'s accessibility and performance standard.',
      'Instrument product usage with restraint, and review it with the founder on a regular cycle.',
      'Treat any bug that hides what an answer rests on as a first-priority fix.',
    ],
    qualifications: [
      'Experience shipping full-stack web products end to end.',
      'Strong frontend craft, React and TypeScript or equivalent, with accessibility as practice.',
      'Experience building data-dense interfaces for expert users.',
      'Care for performance on ordinary hardware.',
    ],
    preferred: [
      'Scientific or research-tool interfaces.',
      'Data visualisation for expert users.',
      'Design-system experience.',
    ],
    scenario:
      'Scientists say they do not trust a results page, but cannot point to anything wrong on it. How do you find out what is actually making them hesitate, and what do you change first?',
  },
  {
    slug: 'data-engineer-scientific-data',
    team: 'engineering',
    title: 'Data Engineer, Scientific Data',
    summary:
      'Build the pipelines that keep the evidence corpus current, licensed, and traceable — from source to knowledge object.',
    workOn: [
      'Ingestion pipelines for the evidence corpus: public variant resources and literature, landed with their licences and provenance attached, never stripped.',
      'The transformation from raw source records to curated knowledge objects — deduplication, normalisation, and the checks that catch a source changing shape underneath us.',
      'Data quality as a measured thing: coverage, staleness, and disagreement between sources, reported like the benchmark reports accuracy.',
      'The unglamorous correctness work — identifiers. A variant that cannot be found because its identifier was mishandled is a wrong answer waiting to happen, and you are the person who prevents it.',
    ],
    bring: [
      'Data engineering experience with messy, real-world sources: schema drift, silent format changes, and records that lie politely.',
      'Familiarity with biomedical data sources and their licensing terms, or the diligence to learn them before touching the data.',
      'Pipeline craft: idempotent, observable, re-runnable jobs whose outputs another engineer can verify.',
      'Respect for provenance: in this company, where a record came from is part of the record.',
    ],
    responsibilities: [
      'Build ingestion pipelines for public variant resources and literature, with licence and provenance attached at landing.',
      'Own identifier integrity: normalisation and mapping so every variant record stays findable.',
      'Detect source schema drift and silent format changes, and quarantine bad landings before they reach the corpus.',
      'Report data quality, coverage, staleness, and disagreement between sources, on a regular cycle.',
      'Keep every pipeline idempotent, observable, and re-runnable.',
    ],
    qualifications: [
      'Experience building data pipelines over messy external sources.',
      'Strong SQL and Python, with schema design and data modelling behind them.',
      'Experience measuring and monitoring data quality.',
      'Respect for licensing and provenance in data work.',
    ],
    preferred: [
      'Biomedical data sources such as ClinVar, Europe PMC, and gnomAD.',
      'Genomic identifier systems: HGVS, rsIDs, and allele registries.',
      'Workflow orchestration experience, Airflow or similar.',
    ],
    scenario:
      'A source you ingest silently changes a column\'s meaning: same name, same format, different definition. How would your pipeline catch it, and if it did not, how would you find every record it poisoned?',
  },
  {
    slug: 'product-designer-scientific-tools',
    team: 'design',
    title: 'Product Designer, Scientific Tools',
    summary:
      'Design the interfaces where evidence becomes legible: answers, declines, and the proof underneath both.',
    workOn: [
      'The answer experience: how a cited answer is laid out so its evidence can be inspected claim by claim — and how a decline is designed so it teaches instead of dead-ending.',
      'The design system of the product and the site: one visual language — bright, calm, precise — from the marketing page to the result dossier.',
      'Scientific visualisation: evidence networks, confidence, and coverage drawn honestly, where a chart never claims more than the data under it.',
      'Designing with the pilot scientists: watching real researchers use the thing, and letting what they hesitate over set the design agenda.',
    ],
    bring: [
      'Product design experience on data-dense tools — dashboards, research software, developer tools, or scientific interfaces.',
      'A portfolio that shows restraint: you know when the bravest design decision is a plain sentence and a clear source.',
      'Systems thinking: components, states, and edge cases (including the state that says "we don\u2019t know") designed as first-class citizens.',
      'Alignment with the house rule: design here serves verification. If a visual makes an answer feel more certain than its evidence, the visual is wrong.',
    ],
    responsibilities: [
      'Design the answer and decline experiences so evidence can be inspected claim by claim.',
      'Maintain the design system across product and site, with the "we don\'t know" state designed as a first-class citizen.',
      'Design scientific visualisations that never claim more than the data under them.',
      'Run design sessions with pilot scientists, and turn what they hesitate over into the design agenda.',
      'Audit shipped surfaces for any visual that makes an answer feel more certain than its evidence.',
    ],
    qualifications: [
      'Product design experience on data-dense tools, dashboards, or research software.',
      'A portfolio that shows systems thinking and restraint.',
      'Experience designing states for uncertainty and error, not only for success.',
      'Fluency with modern design tooling and design systems.',
    ],
    preferred: [
      'Scientific, research, or developer tools.',
      'Data visualisation design.',
      'Experience running sessions with expert users and designing from what they do, not what they say.',
    ],
    scenario:
      'Design the screen for \'we cannot answer this\' so a scientist leaves knowing more than when they arrived. Describe the layout, what is shown first, and what you would refuse to put on it.',
  },
];

export function roleBySlug(slug: string): Role | undefined {
  return ROLES.find((r) => r.slug === slug);
}

export function teamName(id: string): string {
  return TEAMS.find((t) => t.id === id)?.name ?? id;
}

/** The real application route: email, with the role in the subject and
 *  the guidance the founder actually reads for in the body. */
export function applyHref(role: Role): string {
  const subject = `Application — ${role.title}`;
  const body = [
    `Hello Umesh,`,
    ``,
    `I am applying for the ${role.title} role at Provome.`,
    ``,
    `My resume is attached.`,
    ``,
    `The hardest evidence problem I have worked on, and what I did about it:`,
    ``,
    `(a short note here — a few honest paragraphs are worth more than a long cover letter)`,
  ].join('\n');
  return `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const GENERAL_APPLY_HREF = `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(
  'General application — Provome',
)}&body=${encodeURIComponent(
  [
    'Hello Umesh,',
    '',
    'I do not see my role listed, but I believe I belong at Provome. My resume is attached.',
    '',
    'The work I would do here, and the hardest evidence problem I have worked on:',
    '',
  ].join('\n'),
)}`;
