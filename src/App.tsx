import { useEffect, useState } from 'react';
import { Ambient } from './components/Ambient';
import Home from './pages/Home';
import Platform from './pages/Platform';
import Technology from './pages/Technology';
import Research from './pages/Research';
import Developers from './pages/Developers';
import Company from './pages/Company';
import Careers from './pages/Careers';
import CareerRole from './pages/CareerRole';
import CareerApply, { CareerThanks } from './pages/CareerApply';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import { roleBySlug } from './data/roles';

export const ROUTES = [
  { path: '/', label: 'Home' },
  { path: '/platform', label: 'Platform' },
  { path: '/technology', label: 'Technology' },
  { path: '/research', label: 'Research' },
  { path: '/developers', label: 'Developers' },
  { path: '/company', label: 'Company' },
  { path: '/careers', label: 'Careers' },
  { path: '/contact', label: 'Contact' },
] as const;

/** A role detail path: /careers/<slug> for a slug that exists. */
function roleSlugFromPath(path: string): string | null {
  const m = path.match(/^\/careers\/([a-z0-9-]+)$/);
  if (!m) return null;
  return roleBySlug(m[1]) ? m[1] : null;
}

/** An application path: /careers/<slug>/apply, or /careers/general/apply. */
function applySlugFromPath(path: string): string | null {
  const m = path.match(/^\/careers\/([a-z0-9-]+)\/apply$/);
  if (!m) return null;
  return m[1] === 'general' || roleBySlug(m[1]) ? m[1] : null;
}

function routeFromHash(): string {
  const h = window.location.hash.replace(/^#/, '');
  const path = h.split('?')[0] || '/';
  if (ROUTES.some((r) => r.path === path)) return path;
  if (path === '/careers/thanks') return path;
  if (path === '/privacy') return path;
  if (roleSlugFromPath(path)) return path;
  if (applySlugFromPath(path)) return path;
  return '/';
}

/** The top-level section a path belongs to (role pages live under Careers). */
function baseRoute(path: string): string {
  return path.startsWith('/careers/') ? '/careers' : path;
}

const CENTER_LINKS = [
  { path: '/technology', label: 'Technology' },
  { path: '/research', label: 'Research' },
  { path: '/platform', label: 'Platform' },
  { path: '/company', label: 'Company' },
  { path: '/careers', label: 'Careers' },
] as const;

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

function Nav({ route }: { route: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [route]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}`}>
      <nav className="nav-inner" aria-label="Primary">
        <a className="brand" href="#/" aria-label="Provome home">
          <img src="/provome-website/brand/provome-logo-tick.png" alt="" width={33} height={46} />
          Provome
        </a>
        <div className="nav-center">
          {CENTER_LINKS.map((r) => (
            <a
              key={r.path}
              href={`#${r.path}`}
              aria-current={route === r.path ? 'page' : undefined}
            >
              {r.label}
            </a>
          ))}
        </div>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <a className="btn btn-primary small nav-try" href="#/platform">
          Try Provome
          <ArrowUpRight />
        </a>
        <div className={`nav-links${open ? ' open' : ''}`}>
          {ROUTES.slice(1).map((r) => (
            <a
              key={r.path}
              href={`#${r.path}`}
              aria-current={route === r.path ? 'page' : undefined}
            >
              {r.label}
            </a>
          ))}
          <a className="btn btn-primary small nav-cta" href="#/platform">
            Try Provome
            <ArrowUpRight />
          </a>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src="/provome-website/brand/provome-logo-tick.png" alt="" width={29} height={40} />
              Provome
            </div>
            <p className="tagline">Evidence before answers.</p>
            <p style={{ lineHeight: 1.65, maxWidth: 340 }}>
              An evidence-grounded scientific AI for human rare-disease variants. It answers only
              when the evidence holds — and declines, with a reason, when it does not.
            </p>
            <p>
              <span className="use-line">Research use only. No clinical or diagnostic claims.</span>
            </p>
          </div>
          <nav aria-label="Product">
            <h4>Product</h4>
            <ul>
              <li><a href="#/platform">Platform</a></li>
              <li><a href="#/technology">Technology</a></li>
              <li><a href="#/developers">Developers</a></li>
            </ul>
          </nav>
          <nav aria-label="Science">
            <h4>Science</h4>
            <ul>
              <li><a href="#/research">Research &amp; benchmarks</a></li>
              <li>
                <a href="https://github.com/umeshlinga/provome" target="_blank" rel="noreferrer">
                  Scientific repository
                </a>
              </li>
              <li>
                <a href="https://github.com/umeshlinga" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h4>Company</h4>
            <ul>
              <li><a href="#/company">About</a></li>
              <li><a href="#/careers">Careers</a></li>
              <li><a href="#/contact">Contact</a></li>
              <li><a href="#/privacy">Privacy</a></li>
              <li>
                <a
                  href="https://www.linkedin.com/in/umesh-linga-aa8321293"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="footer-note">
          The molecular visuals on this site are conceptual scientific artwork created for
          Provome. They are not experimental data or validated molecular simulations.
        </p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Provome. All rights reserved.</span>
          <span>Cite. Verify. Answer. Or decline.</span>
        </div>
      </div>
    </footer>
  );
}

/** Per-page titles and descriptions, kept in step with each page's own
 *  opening words — no claim appears here that the page does not make. */
const PAGE_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Provome — Evidence before answers',
    description:
      'Provome is an evidence-grounded scientific AI for human rare-disease variants. It answers only when the evidence holds — and declines, with a reason, when it does not. Evidence before answers.',
  },
  '/platform': {
    title: 'Platform — Provome',
    description:
      'Provome is an evidence-grounded scientific AI for human rare-disease variants. It answers a variant question only when the evidence behind it holds — and declines, with an explanation, when it does not.',
  },
  '/technology': {
    title: 'Technology — Provome',
    description:
      "Provome's technology is organized around a simple requirement: every claim in an answer must be tied to its source, and the system must know when the evidence is not enough.",
  },
  '/research': {
    title: 'Research — Provome',
    description:
      'Provome is evaluated on two questions at once: when it answers, is it right — and when it declines, is it right to decline? Benchmarks, the gold set, the frozen pilot, and the methodology.',
  },
  '/developers': {
    title: 'Developers — Provome',
    description:
      'Build with Provome: the evidence layer for AI assistants — cited, verifiable variant answers through the plugin, with API and MCP integration where the project supports it.',
  },
  '/company': {
    title: 'Company — Provome',
    description:
      'Provome is an evidence-grounded scientific AI company founded by Umesh Linga, a bioinformatics scientist and AI/ML engineer based in Indianapolis, Indiana.',
  },
  '/careers': {
    title: 'Careers — Provome',
    description:
      'Provome is an early-stage company building the evidence layer for biology. Open roles across Science, AI & Machine Learning, Engineering, and Design — full-time, Indianapolis, IN · Remote (US).',
  },
  '/contact': {
    title: 'Contact — Provome',
    description:
      'Contact Provome through GitHub and LinkedIn. Research use only. No clinical or diagnostic claims.',
  },
  '/privacy': {
    title: 'Privacy — Provome',
    description:
      'Provome\u2019s privacy notice: this site sets no tracking cookies and runs no analytics or advertising trackers; the hosting provider keeps standard server logs; job applications are processed by FormSubmit and emailed to the founder, for hiring evaluation only.',
  },
};

export default function App() {
  const [route, setRoute] = useState<string>(() =>
    typeof window === 'undefined' ? '/' : routeFromHash(),
  );

  // Keep the tab title and meta description in step with the page.
  useEffect(() => {
    const slug = roleSlugFromPath(route);
    const role = slug ? roleBySlug(slug) : undefined;
    const tag = document.querySelector('meta[name="description"]');
    if (role) {
      document.title = `${role.title} — Careers at Provome`;
      if (tag) tag.setAttribute('content', role.summary);
      return;
    }
    const applySlug = applySlugFromPath(route);
    if (applySlug) {
      const applyRole = applySlug === 'general' ? undefined : roleBySlug(applySlug);
      document.title = `Apply — ${applyRole ? applyRole.title : 'General Application'} — Provome`;
      if (tag) {
        tag.setAttribute(
          'content',
          'Apply to Provome: your details, your resume, and three questions answered in your own words. The application goes directly to the founder.',
        );
      }
      return;
    }
    if (route === '/careers/thanks') {
      document.title = 'Application received — Provome';
      return;
    }
    const meta = PAGE_META[baseRoute(route)] ?? PAGE_META['/'];
    document.title = meta.title;
    if (tag) tag.setAttribute('content', meta.description);
  }, [route]);

  useEffect(() => {
    const onHash = () => {
      setRoute(routeFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Scroll-reveal wiring for elements with .reveal
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [route]);

  // Gentle scroll parallax for the integrated artwork backdrops: each
  // backdrop image drifts a few pixels against the scroll, at a
  // different depth from the content above it. Transform only,
  // rAF-throttled, and fully off under reduced motion.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const imgs = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.section-bg img, .hero-bg img, .visual-band img:not(.live-poster), .side-art img:not(.live-poster)',
      ),
    );
    if (imgs.length === 0) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      for (const img of imgs) {
        const host = img.parentElement;
        if (!host) continue;
        const r = host.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        const centre = r.top + r.height / 2;
        const shift = Math.max(-30, Math.min(30, (centre - vh / 2) * -0.05));
        img.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.14)`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [route]);

  // Light that answers back: a soft pool of light follows the pointer
  // across cards and buttons (CSS consumes --mx / --my on hover).
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = e.target as HTMLElement;
      const host = el.closest?.('.card, .btn') as HTMLElement | null;
      if (!host) return;
      const r = host.getBoundingClientRect();
      host.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(0)}px`);
      host.style.setProperty('--my', `${(e.clientY - r.top).toFixed(0)}px`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          // "#main" would be read by the hash router as a route change.
          // Skip by focus instead: same destination, no navigation.
          e.preventDefault();
          const main = document.getElementById('main');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView();
          }
        }}
      >
        Skip to content
      </a>
      <Nav route={baseRoute(route)} />
      <Ambient level={route === '/' ? 1 : 0.55} />
      <div className="page-shell">
        <main id="main" tabIndex={-1}>
          {route === '/' && <Home />}
          {route === '/platform' && <Platform />}
          {route === '/technology' && <Technology />}
          {route === '/research' && <Research />}
          {route === '/developers' && <Developers />}
          {route === '/company' && <Company />}
          {route === '/careers' && <Careers />}
          {route === '/careers/thanks' && <CareerThanks />}
          {roleSlugFromPath(route) && (
            <CareerRole role={roleBySlug(roleSlugFromPath(route)!)!} />
          )}
          {applySlugFromPath(route) && (
            <CareerApply slug={applySlugFromPath(route)!} />
          )}
          {route === '/contact' && <Contact />}
          {route === '/privacy' && <Privacy />}
        </main>
        <Footer />
      </div>
    </>
  );
}
