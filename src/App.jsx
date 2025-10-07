import React from 'react'

const projects = [
  {
    title: 'Calibration UI',
    description: 'Interactive UI for experiment calibration and review workflows. Highlights: micro-frontend architecture, React Query, module federation.',
    tech: ['React', 'TypeScript', 'Module Federation'],
    link: 'https://akshayaportfolio.lovable.app/'
  },
  {
    title: 'Network Ops Dashboard',
    description: 'Mock enterprise dashboard for change automation, compliance, and workflow tracking.',
    tech: ['React', 'Vite', 'REST'],
    link: '#'
  },
  {
    title: 'HealthKit Medication Web',
    description: 'Web Pharmacy app UI components in a monorepo setting; patterns, linting, and rebrand support.',
    tech: ['React', 'Monorepo', 'Jest'],
    link: '#'
  }
]

function Header() {
  return (
    <nav>
      <div style={{fontWeight: 800}}>Akshaya Baddam</div>
      <div className="nav-links">
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a href="https://github.com/YOUR_GITHUB_USERNAME" target="_blank" rel="noreferrer">GitHub</a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero container">
      <h1>Front‑End Engineer • React / TypeScript</h1>
      <p>7+ years building performant, accessible, and scalable web apps. Micro‑frontends, CI/CD, testing, and DX.</p>
      <div className="chips">
        {['React','TypeScript','Next.js','Module Federation','Redux','Jest','Cypress','AWS'].map(t => <span className="chip" key={t}>{t}</span>)}
      </div>
    </header>
  )
}

function Projects() {
  return (
    <section id="projects" className="section container">
      <h2>Projects</h2>
      <div className="card-grid">
        {projects.map(p => (
          <article className="card" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <div className="chips">
              {p.tech.map(t => <span className="chip" key={t}>{t}</span>)}
            </div>
            <div className="meta">
              <a className="btn" href={p.link} target="_blank" rel="noreferrer">View</a>
              <span style={{color:'#a6b3c2'}}>Source in GitHub</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  const skills = [
    'React, Next.js, React Query, Redux',
    'TypeScript, Node.js, REST, GraphQL',
    'Micro‑frontends (Module Federation)',
    'Testing: Jest, Testing Library, Cypress',
    'CI/CD: GitHub Actions, Jenkins, Docker',
    'Performance: Lighthouse, code‑splitting, prefetch'
  ]
  return (
    <section id="skills" className="section container">
      <h2>Skills</h2>
      <ul>
        {skills.map(s => <li key={s}>{s}</li>)}
      </ul>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section container">
      <h2>Contact</h2>
      <p>📧 <a className="inline" href="mailto:akshaya@example.com">akshaya@example.com</a> · 💼 <a className="inline" href="https://www.linkedin.com/in/YOUR_LINKEDIN" target="_blank" rel="noreferrer">LinkedIn</a></p>
    </section>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <Projects />
      <Skills />
      <footer className="footer container">
        Built with React & Vite · © {new Date().getFullYear()} Akshaya Baddam
      </footer>
      <Contact />
    </>
  )
}
