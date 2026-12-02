import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  MoveUpRight,
  Phone,
  Send,
  Sparkles,
  X,
} from 'lucide-react'
import { portfolio } from './data'
import './App.css'

const SpaceScene = lazy(() => import('./SpaceScene.jsx'))
const heroPhrases = ['Business decisions', 'Reliable reporting', 'Clearer signals']
const currentYear = new Date().getFullYear()

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.2, 0.7, 0.2, 1] } },
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <motion.div
      className="section-heading"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div>
        <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      <span className="section-number">{number}</span>
    </motion.div>
  )
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Education', '#education'],
    ['Contact', '#contact'],
  ]

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label={`${portfolio.name}, home`}>
        <span className="wordmark-icon">S<span>D</span></span>
        <span className="wordmark-label">SHWETA<span className="wordmark-divider">/</span>DATA</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}

function Hero({ sceneEnabled }) {
  const [phraseIndex, setPhraseIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhraseIndex((index) => (index + 1) % heroPhrases.length)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="hero-section" id="home">
      <div className="hero-grid-bg" aria-hidden="true" />
      {sceneEnabled && (
        <div className="scene-layer" aria-hidden="true">
          <Suspense fallback={null}><SpaceScene /></Suspense>
        </div>
      )}
      <div className="hero-content page-width">
        <motion.div
          className="hero-copy"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div className="availability" variants={reveal}>
            <span className="availability-pulse" />
            <span>{portfolio.availability}</span>
            <span className="availability-divider">·</span>
            <span>{portfolio.location}</span>
          </motion.div>
          <motion.p className="hero-kicker" variants={reveal}>
            <span className="kicker-line" /> DATA WITH DIRECTION
          </motion.p>
          <motion.h1 variants={reveal}>
            Data Analyst<span className="hero-punctuation">.</span>
            <span className="hero-headline">{portfolio.headline}</span>
          </motion.h1>
          <motion.p className="hero-intro" variants={reveal}>{portfolio.heroIntro}</motion.p>
          <motion.div className="typing-line" variants={reveal} aria-live="polite">
            <span className="typing-label">MAKING DATA USEFUL FOR</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={heroPhrases[phraseIndex]}
                className="typing-phrase"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                {heroPhrases[phraseIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>
          <motion.div className="hero-actions" variants={reveal}>
            <a className="button button-primary" href="#contact">
              Hire me <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={portfolio.resumePath} download>
              Download resume <ArrowDown size={16} aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div className="hero-tools" variants={reveal}>
            <span>EXCEL</span><i /><span>SQL</span><i /><span>PYTHON</span><i /><span>POWER BI</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.96, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="visual-coordinate">21°08&apos;N&nbsp; 79°05&apos;E</div>
          <div className="dashboard-card">
            <div className="dashboard-top">
              <span className="dashboard-icon"><BarChart3 size={17} /></span>
              <div><span className="dashboard-overline">DATA SNAPSHOT</span><span className="dashboard-title">From raw to ready</span></div>
              <span className="live-indicator"><i /> LIVE</span>
            </div>
            <div className="chart-area" role="img" aria-label="Decorative data visualization showing a rising trend">
              <div className="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span></div>
              <div className="chart-plot">
                <div className="chart-gridline gridline-one" />
                <div className="chart-gridline gridline-two" />
                <div className="chart-gridline gridline-three" />
                <svg className="chart-line" viewBox="0 0 360 148" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="chartStroke" x1="0" x2="1">
                      <stop offset="0%" stopColor="#52d9f5" />
                      <stop offset="100%" stopColor="#b08bff" />
                    </linearGradient>
                    <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#68c7f5" stopOpacity=".25" />
                      <stop offset="100%" stopColor="#68c7f5" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 121 C30 111 33 90 61 98 S94 119 121 82 S160 98 184 68 S221 80 245 57 S278 74 300 37 S333 56 360 18 V148 H0Z" fill="url(#chartFill)" />
                  <path d="M0 121 C30 111 33 90 61 98 S94 119 121 82 S160 98 184 68 S221 80 245 57 S278 74 300 37 S333 56 360 18" fill="none" stroke="url(#chartStroke)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                  <circle cx="300" cy="37" r="4" fill="#c5a7ff" />
                </svg>
                <div className="chart-x-labels"><span>INPUT</span><span>QUALITY</span><span>INSIGHT</span><span>ACTION</span></div>
              </div>
            </div>
            <div className="dashboard-footer">
              <span><i className="legend-dot cyan" />Clean data</span>
              <span><i className="legend-dot violet" />Clear decisions</span>
              <span className="dashboard-footer-mark"><Sparkles size={14} /> SIGNAL FOUND</span>
            </div>
          </div>
          <div className="floating-chip chip-one"><span className="chip-dot" /> SQL / QUERY</div>
          <div className="floating-chip chip-two"><Layers3 size={13} /> POWER BI</div>
          <div className="visual-caption">FIG 01 <span>INSIGHT IN MOTION</span></div>
        </motion.div>
      </div>
      <div className="hero-bottom page-width">
        <span>SCROLL TO EXPLORE</span>
        <div className="scroll-track"><motion.span animate={{ y: [0, 12, 0] }} transition={{ duration: 1.5, repeat: Infinity }} /></div>
        <span className="hero-bottom-location">BASED IN NAGPUR <span>·</span> AVAILABLE REMOTELY</span>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="page-width">
        <SectionHeading eyebrow="A LITTLE CONTEXT" title="Analytical by nature. Human by design." number="01" />
        <div className="about-layout">
          <motion.div className="about-statement" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="quote-mark">“</span>
            <p>{portfolio.about}</p>
            <div className="about-signature"><span className="signature-rule" /> {portfolio.name} <span>·</span> {portfolio.role}</div>
          </motion.div>
          <motion.figure
            className="about-portrait"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img
              src={portfolio.portraitPath}
              alt={`Illustrated portrait of ${portfolio.name}`}
              width="240"
              height="300"
              loading="lazy"
              decoding="async"
            />
            <figcaption><span className="availability-pulse" /> THE HUMAN BEHIND THE DATA</figcaption>
          </motion.figure>
          <div className="about-details">
            <div className="about-fact">
              <span className="fact-index">01 / EDUCATION</span>
              <strong>{portfolio.education.degree}</strong>
              <span>{portfolio.education.college}</span>
            </div>
            <div className="about-fact">
              <span className="fact-index">02 / BASE</span>
              <strong>{portfolio.location}</strong>
              <span>{portfolio.availability}</span>
            </div>
            <div className="about-fact">
              <span className="fact-index">03 / APPROACH</span>
              <strong>Clarity over complexity</strong>
              <span>Careful checks, useful context, and insights people can act on.</span>
            </div>
          </div>
        </div>
        <div className="capabilities">
          <div className="capabilities-heading">
            <span className="eyebrow"><span className="eyebrow-dot" /> HOW I CAN HELP</span>
            <p>What I can do for your team</p>
          </div>
          <div className="capabilities-grid">
            {portfolio.capabilities.map((item, index) => (
              <motion.article
                className="capability-card"
                key={item.title}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.06 }}
              >
                <span className="capability-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ArrowUpRight size={16} aria-hidden="true" />
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="section skills-section" id="skills">
      <div className="page-width">
        <SectionHeading
          eyebrow="TOOLS, USED THOUGHTFULLY"
          title="A practical analytics toolkit."
          description="From a careful first pass in a spreadsheet to a dashboard a team can use every day."
          number="02"
        />
        <div className="skills-layout">
          <div className="skill-orbit" aria-label="Analytics skill constellation">
            <div className="skill-orbit-ring ring-a" />
            <div className="skill-orbit-ring ring-b" />
            <div className="skill-orbit-ring ring-c" />
            <motion.div
              className="orbit-core"
              animate={reducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            >
              <span className="core-spark"><Sparkles size={23} /></span>
              <strong>DATA</strong><span>TO DECISIONS</span>
            </motion.div>
            <span className="orbit-label label-excel">EXCEL</span>
            <span className="orbit-label label-sql">SQL</span>
            <span className="orbit-label label-python">PYTHON</span>
            <span className="orbit-label label-powerbi">POWER BI</span>
            <span className="orbit-label label-genai">GENAI</span>
            <span className="orbit-label label-github">GITHUB</span>
          </div>
          <div className="skills-list">
            {portfolio.skillGroups.map((group, index) => (
              <motion.article
                className="skill-group"
                key={group.name}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08 }}
              >
                <div className="skill-group-heading">
                  <span className="skill-group-index">0{index + 1}</span>
                  <h3>{group.name}</h3>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </div>
                <ul className="skill-tags">
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </motion.article>
            ))}
            <div className="skill-note"><span className="note-star">✳</span> GenAI-assisted analysis · GitHub collaboration</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="page-width">
        <SectionHeading
          eyebrow="SELECTED WORK"
          title="Questions turned into useful tools."
          description="A selection of analytics projects focused on cleaner data, clearer reporting, and practical business questions."
          number="03"
        />
        <div className="projects-grid">
          {portfolio.projects.map((project, index) => (
            <motion.article
              className={`project-card${index === 0 ? ' project-featured' : ''}`}
              key={project.name}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: (index % 2) * 0.08 }}
              whileHover={{ y: -5 }}
            >
              <div className="project-card-top">
                <span className="project-index">PROJECT / 0{index + 1}</span>
                <span className="project-icon"><BarChart3 size={18} aria-hidden="true" /></span>
              </div>
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <div className="project-tools">
                {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
              </div>
              <div className="project-result">
                <span>KEY RESULT</span>
                <strong>{project.keyResult}</strong>
              </div>
              <details className="project-details">
                <summary>Explore the case study <ChevronDown size={15} aria-hidden="true" /></summary>
                <dl>
                  <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                  <div><dt>Approach</dt><dd>{project.approach}</dd></div>
                  <div><dt>Tools</dt><dd>{project.tools.join(' · ')}</dd></div>
                  <div><dt>Key result</dt><dd>{project.keyResult}</dd></div>
                </dl>
                <p className="project-note">{project.note}</p>
              </details>
              <div className="project-link-row">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <GitBranch size={15} aria-hidden="true" /> View on GitHub <MoveUpRight size={13} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-link-missing">Repository URL to be added</span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
        <p className="projects-footnote"><span className="eyebrow-dot" /> Metrics are intentionally marked for completion until verified project results are added.</p>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="page-width">
        <SectionHeading eyebrow="FOUNDATION & GROWTH" title="A different lens. A data-first direction." number="04" />
        <div className="education-layout">
          <motion.article
            className="education-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="education-card-top">
              <span className="education-icon"><Layers3 size={20} /></span>
              <span className="education-date">{portfolio.education.graduation}</span>
            </div>
            <span className="education-label">EDUCATION / 01</span>
            <h3>{portfolio.education.degree}</h3>
            <p>{portfolio.education.college}</p>
            <div className="education-meta">
              <span>CGPA <strong>{portfolio.education.cgpa}</strong></span>
              <span>{portfolio.education.additional}</span>
            </div>
          </motion.article>
          <motion.article
            className="achievement-card"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="achievement-top"><Sparkles size={18} /><span>TEAM PROJECT / AI</span></div>
            <h3>{portfolio.achievement.title}</h3>
            <p className="achievement-org">{portfolio.achievement.organization}</p>
            <p>{portfolio.achievement.detail}</p>
            <span className="achievement-seal">LEARN <i>·</i> BUILD <i>·</i> SHARE</span>
          </motion.article>
        </div>
      </div>
    </section>
  )
}

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="page-width resume-inner">
        <div className="resume-orb" aria-hidden="true"><div /><div /><div /></div>
        <div>
          <span className="eyebrow"><span className="eyebrow-dot" /> THE ONE-PAGE VIEW</span>
          <h2>Make room for good data.</h2>
          <p>See my experience, tools, and project work in one quick read.</p>
        </div>
        <a className="button button-primary" href={portfolio.resumePath} download>
          Download resume <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

function Contact() {
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [sending, setSending] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    if (!portfolio.formspreeEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${formData.get('name')}`)
      const body = encodeURIComponent(
        `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\n\n${formData.get('message')}`,
      )
      setFormStatus({ type: 'success', message: 'Your email app is opening with your message ready to send.' })
      window.location.href = `mailto:${portfolio.email}?subject=${subject}&body=${body}`
      return
    }

    setSending(true)
    setFormStatus({ type: '', message: '' })
    try {
      const response = await fetch(portfolio.formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      })
      if (!response.ok) throw new Error('The message could not be sent. Please try again or email me directly.')
      form.reset()
      setFormStatus({ type: 'success', message: 'Thanks — your message has been sent. I’ll be in touch soon.' })
    } catch (error) {
      setFormStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please email me directly.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="page-width">
        <SectionHeading eyebrow="START A CONVERSATION" title="Let’s make the next decision clearer." description={portfolio.contactIntro} number="05" />
        <div className="contact-layout">
          <div className="contact-direct">
            <span className="contact-label">DIRECT LINE</span>
            <a href={`mailto:${portfolio.email}`}><span className="contact-icon"><Mail size={17} /></span>{portfolio.email}<ArrowUpRight size={14} /></a>
            <a href={`tel:${portfolio.phoneLink}`}><span className="contact-icon"><Phone size={17} /></span>{portfolio.phone}<ArrowUpRight size={14} /></a>
            <a href={portfolio.github} target="_blank" rel="noreferrer"><span className="contact-icon"><GitBranch size={17} /></span>GitHub profile<ArrowUpRight size={14} /></a>
            {portfolio.linkedin ? (
              <a href={portfolio.linkedin} target="_blank" rel="noreferrer"><span className="contact-icon"><MoveUpRight size={17} /></span>LinkedIn profile<ArrowUpRight size={14} /></a>
            ) : (
              <div className="contact-link-placeholder"><span className="contact-icon"><MoveUpRight size={17} /></span>LinkedIn <span className="placeholder-text">profile URL needed</span></div>
            )}
            <div className="contact-status"><span className="availability-pulse" /> OPEN TO REMOTE OPPORTUNITIES</div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>OR SEND A NOTE</span><span className="form-step">01 — 03</span></div>
            <label>
              <span>Your name</span>
              <input autoComplete="name" name="name" placeholder="How should I address you?" required />
            </label>
            <label>
              <span>Email address</span>
              <input autoComplete="email" name="email" type="email" placeholder="you@company.com" required />
            </label>
            <label>
              <span>What’s on your mind?</span>
              <textarea name="message" rows="4" placeholder="A role, a data challenge, or just say hello..." required />
            </label>
            <button className="button button-primary form-submit" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send message'} <Send size={15} aria-hidden="true" />
            </button>
            <p className="form-status" role={formStatus.type === 'error' ? 'alert' : 'status'} aria-live="polite">
              {formStatus.message && (formStatus.type === 'success' ? <Check size={15} /> : <X size={15} />)}
              {formStatus.message}
            </p>
            {!portfolio.formspreeEndpoint && <p className="form-hint">The form opens your email app until a Formspree endpoint is added.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-inner">
        <a className="wordmark footer-wordmark" href="#home"><span className="wordmark-icon">S<span>D</span></span><span className="wordmark-label">SHWETA<span className="wordmark-divider">/</span>DATA</span></a>
        <p>{portfolio.footerNote}</p>
        <span>© {currentYear} {portfolio.name}</span>
        <a className="back-top" href="#home" aria-label="Back to top"><ArrowDown className="back-top-icon" size={16} /></a>
      </div>
    </footer>
  )
}

function App() {
  const [sceneEnabled, setSceneEnabled] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    function updatePointer(event) {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', updatePointer, { passive: true })
    return () => window.removeEventListener('pointermove', updatePointer)
  }, [])

  useEffect(() => {
    const isLowPower =
      window.matchMedia('(max-width: 760px)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4)
    if (isLowPower) return undefined

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(() => setSceneEnabled(true), { timeout: 1200 })
      return () => window.cancelIdleCallback(idleId)
    }

    const timerId = window.setTimeout(() => setSceneEnabled(true), 120)
    return () => window.clearTimeout(timerId)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <>
        <a className="skip-link" href="#main">Skip to content</a>
        <Navigation />
        <main id="main">
          <Hero sceneEnabled={sceneEnabled && !reducedMotion} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Resume />
          <Contact />
        </main>
        <Footer />
        <div className="cursor-aura" aria-hidden="true" />
      </>
    </MotionConfig>
  )
}

export default App
