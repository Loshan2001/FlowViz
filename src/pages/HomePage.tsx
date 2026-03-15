import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const NAV_LINKS = ['features', 'docs', 'changelog', 'pricing']

const STATS = [
  { num: '0.4s', label: 'avg analysis time', color: '#4ade80' },
  { num: '15+', label: 'languages supported', color: '#e8edf5' },
  { num: '100%', label: 'static — no runtime needed', color: '#38bdf8' },
  { num: '∞', label: 'repo size limit', color: '#e8edf5' },
]

const FEATURES = [
  { icon: '⬡', title: 'architecture map', desc: 'Visual overview of every module, service, screen, and API layer in your project — structured to match the actual code hierarchy.', iconClass: 'icon-blue' },
  { icon: '⤳', title: 'function call graph', desc: 'Trace exactly which functions call which, across files and modules. Follow logic paths in seconds, not hours.', iconClass: 'icon-green' },
  { icon: '✕', title: 'error highlighting', desc: 'Missing references, undefined imports, and broken calls surface automatically — colour-coded at a glance.', iconClass: 'icon-red' },
  { icon: '⊕', title: 'GitHub connect', desc: 'Connect any public or private repo in one click. Re-run analysis on every push with webhook integration.', iconClass: 'icon-orange' },
  { icon: '⤢', title: 'shareable maps', desc: 'Share a live link with your team. Embed into Notion or Confluence. Export as SVG or JSON.', iconClass: 'icon-pink' },
  { icon: '◌', title: 'VS Code (soon)', desc: 'Jump from the graph directly into your editor. See the map update as you code, in real time.', iconClass: 'icon-muted' },
]

const ROADMAP = [
  {
    phase: 'MVP · now',
    phaseClass: 'phase-now',
    tags: ['architecture map', 'function call graph', 'GitHub connect', 'error highlighting', 'shareable links'],
    tagClass: 'tag-now',
  },
  {
    phase: 'v2 · next',
    phaseClass: 'phase-next',
    tags: ['AI error explanations', 'runtime function flow', 'VS Code extension'],
    tagClass: 'tag-next',
  },
  {
    phase: 'later',
    phaseClass: 'phase-later',
    tags: ['diff views', 'team comments', 'CI/CD integration', 'self-host option'],
    tagClass: 'tag-later',
  },
]

const FOOTER_LINKS = ['privacy', 'terms', 'GitHub', 'contact']

export function HomePage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)

  const handleSubmit = () => {
    if (email.includes('@')) {
      setSubmitted(true)
      setEmail('')
    } else {
      emailRef.current?.focus()
    }
  }

  return (
    <div style={styles.root}>
      <style>{css}</style>

      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <span style={styles.logoDot} />
          FlowViz
        </div>
        <div style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <a key={l} href="#" style={styles.navLink}>{l}</a>
          ))}
          <Link to="/upload" style={styles.navBtn}>early access →</Link>
        </div>
      </nav>

      {/* HERO */}
      <div style={styles.hero}>
        <div style={styles.heroTag}>
          <span style={styles.heroTagDot} className="pulse-dot" />
          static analysis · zero setup
        </div>
        <h1 style={styles.h1}>
          Understand any codebase<br />
          <span style={{ color: '#4ade80' }}>at a glance</span>
        </h1>
        <p style={styles.heroSub}>
          Upload a repo or connect GitHub. FlowViz generates a live architecture map and function call graph —
          highlighting errors, missing references, and hidden dependencies instantly.
        </p>
        <div style={styles.heroActions}>
          <Link to="/upload" style={styles.btnPrimary}>upload your repo →</Link>
          <Link to="/upload" style={styles.btnSecondary}>connect GitHub</Link>
        </div>
        <div style={styles.heroMeta}>
          <span style={styles.heroMetaItem}><span style={styles.check}>✓</span> no install required</span>
          <span style={styles.heroMetaItem}><span style={styles.check}>✓</span> any language</span>
          <span style={styles.heroMetaItem}><span style={styles.check}>✓</span> works on AI-generated code</span>
        </div>
      </div>

      {/* DEMO GRAPH */}
      <div style={styles.demoSection}>
        <div style={styles.demoBar}>
          <div style={{ ...styles.demoCircle, background: '#f87171' }} />
          <div style={{ ...styles.demoCircle, background: '#fb923c' }} />
          <div style={{ ...styles.demoCircle, background: '#4ade80' }} />
          <span style={styles.demoTitle}>my-project / src — function call graph</span>
          <span style={{ ...styles.demoBadge, background: 'rgba(248,113,113,0.12)', color: '#f87171', border: '0.5px solid rgba(248,113,113,0.2)' }}>3 errors</span>
          <span style={{ ...styles.demoBadge, background: 'rgba(74,222,128,0.10)', color: '#4ade80', border: '0.5px solid rgba(74,222,128,0.2)' }}>94 resolved</span>
        </div>
        <div style={{ padding: '24px' }}>
          <svg width="100%" viewBox="0 0 880 280">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M2 1L8 5L2 9" fill="none" stroke="context-stroke" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            {/* api/router.ts */}
            <g>
              <rect x="30" y="110" width="130" height="44" rx="7" fill="#1a2035" stroke="rgba(56,189,248,0.35)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#38bdf8" x="95" y="128" textAnchor="middle">api/router.ts</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="95" y="144" textAnchor="middle">entry point</text>
            </g>
            {/* auth/middleware */}
            <g>
              <rect x="220" y="40" width="140" height="44" rx="7" fill="#1a2035" stroke="rgba(74,222,128,0.3)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#4ade80" x="290" y="58" textAnchor="middle">auth/middleware</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="290" y="74" textAnchor="middle">validateToken()</text>
            </g>
            {/* controllers/users */}
            <g>
              <rect x="220" y="110" width="140" height="44" rx="7" fill="#1a2035" stroke="rgba(74,222,128,0.3)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#4ade80" x="290" y="128" textAnchor="middle">controllers/users</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="290" y="144" textAnchor="middle">getUser(), createUser()</text>
            </g>
            {/* controllers/orders */}
            <g>
              <rect x="220" y="180" width="140" height="44" rx="7" fill="#1a2035" stroke="rgba(74,222,128,0.3)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#4ade80" x="290" y="198" textAnchor="middle">controllers/orders</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="290" y="214" textAnchor="middle">placeOrder()</text>
            </g>
            {/* services/db */}
            <g>
              <rect x="420" y="80" width="130" height="44" rx="7" fill="#1a2035" stroke="rgba(74,222,128,0.3)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#4ade80" x="485" y="98" textAnchor="middle">services/db</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="485" y="114" textAnchor="middle">query(), connect()</text>
            </g>
            {/* services/cache ERROR */}
            <g>
              <rect x="420" y="150" width="130" height="44" rx="7" fill="#1e1010" stroke="rgba(248,113,113,0.5)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#f87171" x="485" y="168" textAnchor="middle">services/cache</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#7a3030" x="485" y="184" textAnchor="middle">⚠ missing: redis.connect</text>
            </g>
            {/* utils/logger */}
            <g>
              <rect x="610" y="60" width="120" height="44" rx="7" fill="#1a2035" stroke="rgba(107,114,128,0.3)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#9ca3af" x="670" y="78" textAnchor="middle">utils/logger</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="670" y="94" textAnchor="middle">log(), warn()</text>
            </g>
            {/* utils/emailer ERROR */}
            <g>
              <rect x="610" y="130" width="120" height="44" rx="7" fill="#1e1010" stroke="rgba(248,113,113,0.5)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#f87171" x="670" y="148" textAnchor="middle">utils/emailer</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#7a3030" x="670" y="164" textAnchor="middle">⚠ undefined ref</text>
            </g>
            {/* models/schema ERROR */}
            <g>
              <rect x="610" y="200" width="120" height="44" rx="7" fill="#1e1010" stroke="rgba(248,113,113,0.5)" strokeWidth="0.5" />
              <text fontFamily="DM Mono,monospace" fontSize="11" fill="#f87171" x="670" y="218" textAnchor="middle">models/schema</text>
              <text fontFamily="DM Mono,monospace" fontSize="10" fill="#7a3030" x="670" y="234" textAnchor="middle">⚠ type mismatch</text>
            </g>
            {/* Connectors */}
            <line x1="160" y1="127" x2="218" y2="67" stroke="rgba(56,189,248,0.3)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="160" y1="132" x2="218" y2="132" stroke="rgba(56,189,248,0.3)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="160" y1="137" x2="218" y2="193" stroke="rgba(56,189,248,0.3)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="360" y1="110" x2="418" y2="100" stroke="rgba(74,222,128,0.25)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="360" y1="132" x2="418" y2="165" stroke="rgba(248,113,113,0.3)" strokeWidth="0.8" strokeDasharray="4 3" markerEnd="url(#arr)" />
            <line x1="360" y1="205" x2="418" y2="172" stroke="rgba(74,222,128,0.25)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="550" y1="95" x2="608" y2="80" stroke="rgba(107,114,128,0.3)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <line x1="550" y1="163" x2="608" y2="152" stroke="rgba(248,113,113,0.3)" strokeWidth="0.8" strokeDasharray="4 3" markerEnd="url(#arr)" />
            <line x1="550" y1="175" x2="608" y2="210" stroke="rgba(248,113,113,0.3)" strokeWidth="0.8" strokeDasharray="4 3" markerEnd="url(#arr)" />
            {/* Legend */}
            <line x1="30" y1="258" x2="55" y2="258" stroke="rgba(74,222,128,0.5)" strokeWidth="0.8" markerEnd="url(#arr)" />
            <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="60" y="262">resolved call</text>
            <line x1="150" y1="258" x2="175" y2="258" stroke="rgba(248,113,113,0.4)" strokeWidth="0.8" strokeDasharray="4 3" markerEnd="url(#arr)" />
            <text fontFamily="DM Mono,monospace" fontSize="10" fill="#4b5563" x="180" y="262">broken reference</text>
          </svg>
        </div>
      </div>

      {/* STATS */}
      <div style={styles.stats}>
        {STATS.map((s) => (
          <div key={s.label} style={styles.stat}>
            <span style={{ ...styles.statNum, color: s.color }}>{s.num}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <div style={styles.features}>
        <div style={styles.sectionLabel}>what you get</div>
        <div style={styles.sectionTitle}>
          Everything you need<br />to read unknown code fast
        </div>
        <div style={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} style={styles.featureCard} className="feature-card">
              <div className={`feature-icon ${f.iconClass}`}>{f.icon}</div>
              <div style={styles.featureTitle}>{f.title}</div>
              <div style={styles.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ROADMAP */}
      <div style={styles.roadmap}>
        <div style={styles.sectionLabel}>roadmap</div>
        <div style={{ ...styles.sectionTitle, marginBottom: 24 }}>What's shipping when</div>
        {ROADMAP.map((r) => (
          <div key={r.phase} style={styles.roadmapRow}>
            <span className={`roadmap-phase ${r.phaseClass}`}>{r.phase}</span>
            <div style={styles.roadmapItems}>
              {r.tags.map((tag) => (
                <span key={tag} className={`roadmap-tag ${r.tagClass}`}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <div style={styles.ctaText}>
          <h2 style={styles.ctaH2}>Get early access</h2>
          <p style={styles.ctaP}>We're onboarding teams with complex or AI-generated codebases first.</p>
        </div>
        <div style={styles.ctaActions}>
          {submitted ? (
            <p style={{ fontFamily: 'DM Mono,monospace', fontSize: 13, color: '#4ade80' }}>
              ✓ You're on the list!
            </p>
          ) : (
            <div style={styles.inputRow}>
              <input
                ref={emailRef}
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                style={styles.ctaInput}
              />
              <button onClick={handleSubmit} style={styles.ctaSub}>request access</button>
            </div>
          )}
          <span style={styles.ctaNote}>no credit card · responds within 48h</span>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          <span style={styles.logoDot} />
          FlowViz
        </div>
        <div style={styles.footerLinks}>
          {FOOTER_LINKS.map((l) => (
            <a key={l} href="#" style={styles.footerLink}>{l}</a>
          ))}
        </div>
        <span style={styles.footerCopy}>© 2026 FlowViz</span>
      </footer>
    </div>
  )
}

// ─── Inline styles (pixel-perfect match to the original widget) ───────────────

const styles: Record<string, React.CSSProperties> = {
  root: {
    background: '#0a0c0f',
    color: '#e8edf5',
    fontFamily: 'DM Mono, monospace',
    fontSize: 13,
    lineHeight: 1.6,
    overflowX: 'hidden',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '18px 36px',
    borderBottom: '0.5px solid rgba(255,255,255,0.07)',
    position: 'sticky',
    top: 0,
    background: 'rgba(10,12,15,0.92)',
    backdropFilter: 'blur(12px)',
    zIndex: 10,
  },
  logo: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 18,
    fontWeight: 800,
    letterSpacing: -0.5,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    color: '#e8edf5',
    textDecoration: 'none',
  },
  logoDot: {
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#4ade80',
    display: 'inline-block',
  },
  navLinks: { display: 'flex', gap: 28, alignItems: 'center' },
  navLink: {
    color: '#6b7280',
    textDecoration: 'none',
    fontSize: 12,
    letterSpacing: '0.05em',
  },
  navBtn: {
    background: '#4ade80',
    color: '#0a0c0f',
    padding: '7px 18px',
    borderRadius: 6,
    fontFamily: 'DM Mono, monospace',
    fontSize: 12,
    fontWeight: 500,
    textDecoration: 'none',
    display: 'inline-block',
  },
  hero: {
    padding: '80px 36px 60px',
    maxWidth: 960,
    margin: '0 auto',
  },
  heroTag: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    border: '0.5px solid rgba(255,255,255,0.13)',
    borderRadius: 20,
    padding: '4px 12px',
    fontSize: 11,
    color: '#4ade80',
    marginBottom: 28,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  heroTagDot: {
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: '#4ade80',
    display: 'inline-block',
  },
  h1: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 'clamp(34px, 5vw, 58px)',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: -1.5,
    marginBottom: 20,
    color: '#e8edf5',
  },
  heroSub: {
    fontSize: 15,
    color: '#6b7280',
    maxWidth: 520,
    lineHeight: 1.7,
    marginBottom: 36,
    fontFamily: 'DM Mono, monospace',
  },
  heroActions: { display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center', marginBottom: 20 },
  btnPrimary: {
    background: '#4ade80',
    color: '#0a0c0f',
    padding: '11px 24px',
    borderRadius: 8,
    fontFamily: 'DM Mono, monospace',
    fontSize: 13,
    fontWeight: 500,
    textDecoration: 'none',
    display: 'inline-block',
  },
  btnSecondary: {
    background: 'transparent',
    color: '#e8edf5',
    border: '0.5px solid rgba(255,255,255,0.13)',
    padding: '11px 24px',
    borderRadius: 8,
    fontFamily: 'DM Mono, monospace',
    fontSize: 13,
    textDecoration: 'none',
    display: 'inline-block',
  },
  heroMeta: { display: 'flex', gap: 24, color: '#6b7280', fontSize: 11 },
  heroMetaItem: { display: 'flex', alignItems: 'center', gap: 6 },
  check: { color: '#4ade80' },
  demoSection: {
    margin: '0 36px 60px',
    border: '0.5px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    background: '#111318',
    overflow: 'hidden',
  },
  demoBar: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '12px 18px',
    borderBottom: '0.5px solid rgba(255,255,255,0.07)',
  },
  demoCircle: { width: 10, height: 10, borderRadius: '50%' },
  demoTitle: { fontSize: 11, color: '#6b7280', marginLeft: 6, flex: 1 },
  demoBadge: { fontSize: 10, padding: '2px 8px', borderRadius: 4, letterSpacing: '0.06em' },
  stats: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 1,
    background: 'rgba(255,255,255,0.07)',
    borderTop: '0.5px solid rgba(255,255,255,0.07)',
    borderBottom: '0.5px solid rgba(255,255,255,0.07)',
  },
  stat: {
    background: '#0a0c0f',
    padding: '24px 28px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  statNum: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 32,
    fontWeight: 800,
    letterSpacing: -1,
  },
  statLabel: { fontSize: 11, color: '#6b7280', letterSpacing: '0.04em' },
  features: {
    padding: '64px 36px',
    maxWidth: 960,
    margin: '0 auto',
  },
  sectionLabel: {
    fontSize: 11,
    color: '#6b7280',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  sectionTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 28,
    fontWeight: 800,
    letterSpacing: -0.5,
    marginBottom: 40,
    lineHeight: 1.2,
    color: '#e8edf5',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: 1,
    background: 'rgba(255,255,255,0.07)',
    border: '0.5px solid rgba(255,255,255,0.07)',
    borderRadius: 12,
    overflow: 'hidden',
  },
  featureCard: {
    background: '#111318',
    padding: '28px 24px',
    transition: 'background 0.2s',
    cursor: 'default',
  },
  featureTitle: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 15,
    fontWeight: 700,
    marginBottom: 8,
    color: '#e8edf5',
  },
  featureDesc: { fontSize: 12, color: '#6b7280', lineHeight: 1.65 },
  roadmap: {
    padding: '0 36px 64px',
    maxWidth: 960,
    margin: '0 auto',
  },
  roadmapRow: {
    display: 'grid',
    gridTemplateColumns: '120px 1fr',
    gap: 20,
    padding: '20px 0',
    borderTop: '0.5px solid rgba(255,255,255,0.07)',
    alignItems: 'start',
  },
  roadmapItems: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  cta: {
    margin: '0 36px 60px',
    border: '0.5px solid rgba(255,255,255,0.13)',
    borderRadius: 12,
    padding: '52px 48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 40,
    background: '#111318',
    flexWrap: 'wrap',
  },
  ctaText: {},
  ctaH2: {
    fontFamily: 'Syne, sans-serif',
    fontSize: 26,
    fontWeight: 800,
    letterSpacing: -0.5,
    marginBottom: 10,
    color: '#e8edf5',
  },
  ctaP: { fontSize: 13, color: '#6b7280', fontFamily: 'DM Mono, monospace' },
  ctaActions: { display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' },
  inputRow: { display: 'flex', gap: 0 },
  ctaInput: {
    background: '#1d2535',
    border: '0.5px solid rgba(255,255,255,0.13)',
    borderRight: 'none',
    color: '#e8edf5',
    padding: '10px 16px',
    borderRadius: '8px 0 0 8px',
    fontFamily: 'DM Mono, monospace',
    fontSize: 12,
    width: 220,
    outline: 'none',
  },
  ctaSub: {
    background: '#4ade80',
    color: '#0a0c0f',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '0 8px 8px 0',
    fontFamily: 'DM Mono, monospace',
    fontSize: 12,
    cursor: 'pointer',
    fontWeight: 500,
  },
  ctaNote: { fontSize: 11, color: '#6b7280' },
  footer: {
    borderTop: '0.5px solid rgba(255,255,255,0.07)',
    padding: '24px 36px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 16,
  },
  footerLogo: {
    fontFamily: 'Syne, sans-serif',
    fontWeight: 800,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#e8edf5',
  },
  footerLinks: { display: 'flex', gap: 20 },
  footerLink: { fontSize: 11, color: '#6b7280', textDecoration: 'none' },
  footerCopy: { fontSize: 11, color: '#6b7280' },
}

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@400;700;800&display=swap');

  .pulse-dot {
    animation: gmPulse 2s ease-in-out infinite;
  }
  @keyframes gmPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.3; }
  }

  .feature-card:hover {
    background: #161b24 !important;
  }

  .feature-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    font-size: 14px;
  }
  .icon-blue  { background: rgba(56,189,248,0.12); color: #38bdf8; border: 0.5px solid rgba(56,189,248,0.2); }
  .icon-green { background: rgba(74,222,128,0.12); color: #4ade80; border: 0.5px solid rgba(74,222,128,0.2); }
  .icon-red   { background: rgba(248,113,113,0.12); color: #f87171; border: 0.5px solid rgba(248,113,113,0.2); }
  .icon-orange{ background: rgba(251,146,60,0.12); color: #fb923c; border: 0.5px solid rgba(251,146,60,0.2); }
  .icon-pink  { background: rgba(244,114,182,0.12); color: #f472b6; border: 0.5px solid rgba(244,114,182,0.2); }
  .icon-muted { background: #161b24; color: #6b7280; border: 0.5px solid rgba(255,255,255,0.13); }

  .roadmap-phase { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; padding-top: 2px; }
  .phase-now  { color: #4ade80; }
  .phase-next { color: #38bdf8; }
  .phase-later{ color: #6b7280; }

  .roadmap-tag { padding: 5px 12px; border-radius: 20px; font-size: 11px; border: 0.5px solid; font-family: 'DM Mono', monospace; }
  .tag-now  { background: rgba(74,222,128,0.08); color: #4ade80; border-color: rgba(74,222,128,0.2); }
  .tag-next { background: rgba(56,189,248,0.08); color: #38bdf8; border-color: rgba(56,189,248,0.2); }
  .tag-later{ background: #161b24; color: #6b7280; border-color: rgba(255,255,255,0.13); }

  @media (max-width: 768px) {
    nav { padding: 14px 20px !important; }
    nav > div:last-child { gap: 16px !important; }
  }
  @media (max-width: 640px) {
    nav > div:last-child a:not(:last-child), nav > div:last-child a[href="#"] { display: none !important; }
  }
`
