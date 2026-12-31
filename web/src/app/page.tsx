const metrics = [
  { label: 'Saved jobs', value: '0', note: 'Roles you want to review' },
  { label: 'Applications', value: '0', note: 'Roles you have applied to' },
  { label: 'Interviews', value: '0', note: 'Applications in progress' },
]

export default function HomePage() {
  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Main navigation">
        <a className="brand" href="#home"><span className="brand-mark">S</span><span>SmartApply <b>AI</b></span></a>
        <p className="nav-label">WORKSPACE</p>
        <nav className="nav-list">
          <a className="nav-item active" href="#home"><span aria-hidden="true">▦</span> Overview</a>
          <a className="nav-item" href="#resume"><span aria-hidden="true">▤</span> Resume</a>
          <a className="nav-item" href="#jobs"><span aria-hidden="true">⌕</span> Saved jobs</a>
          <a className="nav-item" href="#applications"><span aria-hidden="true">✓</span> Applications</a>
        </nav>
        <div className="sidebar-note"><strong>Your search, in one place.</strong><p>Save roles, track applications, and prepare with clear next steps.</p></div>
        <div className="profile"><span className="avatar">RK</span><span><strong>My workspace</strong><small>Private account</small></span></div>
      </aside>

      <section className="main-panel" id="home">
        <header className="topbar"><span>Workspace / Overview</span><button className="quiet-button" type="button">Account</button></header>
        <div className="content">
          <section className="welcome"><div><p className="eyebrow">YOUR JOB SEARCH</p><h1>Make your next move with a clear plan.</h1><p className="subheading">Keep your resume, roles, and application progress together.</p></div><a className="primary-button" href="#jobs">＋ Add a job</a></section>

          <section className="metric-grid" aria-label="Job search summary">
            {metrics.map((metric) => <article className="metric-card" key={metric.label}><p>{metric.label}</p><strong>{metric.value}</strong><span>{metric.note}</span></article>)}
          </section>

          <section className="getting-started" id="jobs"><div className="section-heading"><div><p className="eyebrow">GET STARTED</p><h2>Build your workspace</h2></div><span className="step-count">0 of 3 complete</span></div>
            <div className="steps">
              <article className="step-card"><span className="step-icon resume-icon" aria-hidden="true">▤</span><div><h3>Add your resume</h3><p>Upload one text-based PDF, up to 5 MB.</p><a href="#resume">Set up resume <span aria-hidden="true">→</span></a></div></article>
              <article className="step-card"><span className="step-icon job-icon" aria-hidden="true">⌕</span><div><h3>Save a role</h3><p>Keep a job description handy for review.</p><a href="#jobs">Add a saved job <span aria-hidden="true">→</span></a></div></article>
              <article className="step-card"><span className="step-icon track-icon" aria-hidden="true">✓</span><div><h3>Track after applying</h3><p>Start tracking only after you apply on the employer’s site.</p><a href="#applications">View applications <span aria-hidden="true">→</span></a></div></article>
            </div>
          </section>

          <aside className="privacy-note"><span aria-hidden="true">✦</span><p><strong>AI is optional guidance.</strong> Suggestions may be wrong and never submit applications for you. Your resume is private to your account.</p></aside>
        </div>
      </section>
    </main>
  )
}
