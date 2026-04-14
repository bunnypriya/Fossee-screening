import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarIcon, UsersIcon, ClockIcon, BookOpenIcon, MagnifyingGlassIcon, SunIcon, MoonIcon, HomeIcon, PresentationChartLineIcon, BuildingOffice2Icon, PencilSquareIcon } from '@heroicons/react/24/outline'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'

const MOCK_WORKSHOPS = [
  { id: 101, title: 'Python for Data Science', tag: 'Upcoming', date: 'Oct 15, 2026', duration: '3 Days', participants: 45, desc: 'Master data analysis and visualization using pandas, numpy and matplotlib.' },
  { id: 102, title: 'Advanced React Patterns', tag: 'New', date: 'Oct 22, 2026', duration: '2 Days', participants: 80, desc: 'Deep dive into performance optimization and UI accessibility in React.' },
  { id: 103, title: 'Django Backend Mastery', tag: 'Popular', date: 'Nov 05, 2026', duration: '5 Days', participants: 220, desc: 'Learn to build scalable, secure REST APIs with Django.' },
  { id: 104, title: 'UI/UX Mobile Design', tag: 'Design', date: 'Nov 18, 2026', duration: '1 Day', participants: 65, desc: 'Principles of mobile-first design and high-fidelity prototyping.' },
];

const MOCK_TYPES = [
  { id: 201, name: 'Machine Learning Cohort', description: 'Comprehensive AI training deploying structural LLMs locally.', duration: '14', terms_and_conditions: 'Must have calculus and Python fundamentals.' },
  { id: 202, name: 'Web3 & Rust Smart Contracts', description: 'Learn to deploy hyper-secure contracts on the Solana blockchain.', duration: '7', terms_and_conditions: 'Requires intermediate JavaScript understanding.' },
  { id: 203, name: 'Cybersecurity Penetration Testing', description: 'Attack servers and defend networks in our simulated labs.', duration: '5', terms_and_conditions: 'Must sign digital waiver before participating.' },
];

function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [workshops, setWorkshops] = useState(MOCK_WORKSHOPS);
  const [workshopTypes, setWorkshopTypes] = useState(MOCK_TYPES);
  const [searchQuery, setSearchQuery] = useState("");
  const [theme, setTheme] = useState('light');
  const [loadingWorkshops, setLoadingWorkshops] = useState(true);
  const [loadingTypes, setLoadingTypes] = useState(true);
  const [selectedType, setSelectedType] = useState(null);

  useEffect(() => {
    // Apply theme changes to document
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    // Fetch live backend data to natively join frontend and backend elements!
    fetch('/workshop/api/workshops/')
      .then(res => res.json())
      .then(data => {
        if(data && data.workshops && data.workshops.length > 0) setWorkshops(data.workshops);
        setTimeout(() => setLoadingWorkshops(false), 600); // Artificial delay to show slick skeletons
      })
      .catch(err => {
        console.error('Failed to fetch from Django Backend:', err);
        setLoadingWorkshops(false);
      });
    
    // Fetch Workshop Types strictly for UI mapping
    fetch('/workshop/api/workshop_types/')
      .then(res => res.json())
      .then(data => {
        if(data && data.types && data.types.length > 0) setWorkshopTypes(data.types);
        setTimeout(() => setLoadingTypes(false), 600);
      })
      .catch(err => {
        console.error('Failed to fetch types:', err);
        setLoadingTypes(false);
      });
  }, []);

  const filteredWorkshops = workshops.filter(w => 
    w.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    w.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="app-container">
      {/* Semantic Top Navbar */}
      <header className="navbar" role="banner">
        <div className="nav-brand" tabIndex="0">FOSSEE <span className="text-light">Workshops</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            className="theme-toggle btn-outline"
            style={{ padding: '0.5rem', display: 'flex', borderRadius: '50%', border: 'none', background: 'transparent' }}
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
            aria-label="Toggle Dark Mode"
          >
            {theme === 'light' ? <MoonIcon width={24} /> : <SunIcon width={24} />}
          </button>
          <nav className="nav-links desktop-only" aria-label="Main desktop navigation">
            <button className={`nav-item ${activeTab === 'Home' ? 'active' : ''}`} onClick={() => setActiveTab('Home')} aria-current={activeTab === 'Home' ? 'page' : undefined}>Home</button>
            <button className={`nav-item ${activeTab === 'Statistics' ? 'active' : ''}`} onClick={() => setActiveTab('Statistics')} aria-current={activeTab === 'Statistics' ? 'page' : undefined}>Statistics</button>
            <button className={`nav-item ${activeTab === 'Types' ? 'active' : ''}`} onClick={() => setActiveTab('Types')} aria-current={activeTab === 'Types' ? 'page' : undefined}>Workshop Types</button>
            <button className={`nav-item ${activeTab === 'Propose' ? 'active' : ''}`} onClick={() => setActiveTab('Propose')} aria-current={activeTab === 'Propose' ? 'page' : undefined}>Propose Workshop</button>
          </nav>
        </div>
      </header>

      <main className="main-content" role="main">
        <AnimatePresence mode="wait">
          {activeTab === 'Home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <section className="hero-section" aria-labelledby="hero-title">
                <h1 id="hero-title" className="hero-title">
                  Learn Together,<br/>Grow Together
                </h1>
                <p className="hero-subtitle">
                  Connect with peers and expert instructors to build the skills you've always wanted to learn.
                </p>
                <div className="search-wrapper">
                  <MagnifyingGlassIcon width={24} className="search-icon-svg" />
                  <input 
                    type="text" 
                    className="search-input" 
                    placeholder="What do you want to learn today?" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    aria-label="Search Workshops"
                  />
                </div>
              </section>

              <section aria-labelledby="featured-workshops-title">
                <h2 id="featured-workshops-title" className="section-title">
                  {searchQuery ? `Search Results (${filteredWorkshops.length})` : 'Popular Right Now'}
                </h2>
                <motion.div layout className="workshop-grid">
                  {loadingWorkshops ? (
                     [1, 2, 3, 4].map((i) => (
                       <div key={i} className="workshop-card skeleton" style={{ height: '280px', border: 'none' }} />
                     ))
                  ) : filteredWorkshops.length === 0 ? (
                     <p className="card-desc" style={{gridColumn: '1 / -1', textAlign: 'center'}}>
                       Hmm, we couldn't find any workshops matching that search.
                     </p>
                  ) : filteredWorkshops.map((workshop) => (
                    <motion.article 
                      key={workshop.id} 
                      className="workshop-card"
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -4 }}
                      tabIndex="0"
                    >
                      <header className="card-header">
                        <span className={`tag tag-${workshop.tag.toLowerCase()}`}>{workshop.tag}</span>
                      </header>
                      <h3 className="card-title">{workshop.title}</h3>
                      <p className="card-desc">{workshop.desc}</p>
                      
                      <div className="card-meta">
                        <div className="meta-item">
                          <CalendarIcon width={16} aria-hidden="true" />
                          <span className="visually-hidden">Date:</span>
                          <span>{workshop.date}</span>
                        </div>
                        <div className="meta-item">
                          <ClockIcon width={16} aria-hidden="true" />
                          <span className="visually-hidden">Duration:</span>
                          <span>{workshop.duration}</span>
                        </div>
                        <div className="meta-item">
                          <UsersIcon width={16} aria-hidden="true" />
                          <span className="visually-hidden">Participants enrolled:</span>
                          <span>{workshop.participants}</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setActiveTab('Types')}
                        className="btn-outline"
                        style={{ display: 'block', width: '100%', textAlign: 'center', cursor: 'pointer' }}
                        aria-label={`View topics related to ${workshop.title}`}
                      >
                        See What's Included
                      </button>
                    </motion.article>
                  ))}
                </motion.div>
              </section>
            </motion.div>
          )}

          {activeTab === 'Statistics' && (
            <motion.div 
              key="stats"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="section-title">Community Trends</h2>
              <p className="card-desc">See what fellow students are learning and which workshops are currently trending!</p>
              
              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={workshops.map(w => ({ name: w.title, participation: w.participants }))}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                    <XAxis dataKey="name" tick={{fontSize: 12}} hide={window.innerWidth < 600} />
                    <YAxis />
                    <Tooltip cursor={{fill: 'rgba(37, 99, 235, 0.05)'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                    <Bar dataKey="participation" name="Students Enrolled" radius={[6, 6, 0, 0]}>
                      {workshops.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'][index % 4]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                 <a href="/statistics/public" className="cta-button" style={{display: 'inline-block', textDecoration: 'none'}}>View Full Activity Insights</a>
              </div>
            </motion.div>
          )}

          {activeTab === 'Types' && (
            <motion.div 
              key="types"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <h2 className="section-title">Our Learning Paths</h2>
              <p className="card-desc" style={{marginBottom: '2rem'}}>
                Browse through our carefully crafted courses, designed and taught by passionate instructors.
              </p>
              <div className="workshop-grid">
                  {loadingTypes ? (
                     [1, 2, 3].map((i) => (
                       <div key={i} className="workshop-card skeleton" style={{ height: '220px', border: 'none' }} />
                     ))
                  ) : workshopTypes.length === 0 ? (
                     <p className="card-desc">No courses are actively listed yet.</p>
                  ) : workshopTypes.map((type) => (
                    <motion.article 
                      key={type.id} 
                      className="workshop-card"
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -4 }}
                      style={{ borderTop: '4px solid #3b82f6' }}
                    >
                      <h3 className="card-title" style={{marginTop: '0.5rem'}}>{type.name}</h3>
                      <p className="card-desc">{type.description}</p>
                      
                      <div className="card-meta" style={{ marginTop: '1.5rem' }}>
                        <div className="meta-item">
                          <BookOpenIcon width={16} aria-hidden="true" />
                          <span className="visually-hidden">Syllabus Length:</span>
                          <span style={{fontWeight: 500}}>{type.duration} Day(s) of Learning</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => { setSelectedType(type); setActiveTab('Details'); }}
                        className="btn-outline"
                        style={{ display: 'block', width: '100%', marginTop: '1rem', textAlign: 'center', cursor: 'pointer' }}
                        aria-label={`View course materials for ${type.name}`}
                      >
                        View Course Materials
                      </button>
                    </motion.article>
                  ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Details' && selectedType && (
            <motion.div 
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'left', background: 'var(--card-bg)', padding: '2.5rem', borderRadius: '16px', boxShadow: 'var(--shadow-lg)' }}
            >
              <button 
                onClick={() => setActiveTab('Types')} 
                className="btn-outline" 
                style={{ padding: '0.5rem 1rem', marginBottom: '2rem', border: 'none', background: 'var(--bg-secondary)', cursor: 'pointer', borderRadius: '8px' }}
              >
                ← Back to Courses
              </button>
              
              <h1 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'left' }}>{selectedType.name}</h1>
              
              <div className="card-meta" style={{ marginBottom: '2rem', display: 'flex', gap: '2rem' }}>
                <div className="meta-item">
                  <BookOpenIcon width={24} style={{ color: 'var(--accent-color)' }} />
                  <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{selectedType.duration} Days</span>
                </div>
                <div className="meta-item">
                  <span className={`tag tag-promoted`}>Official FOSSEE Syllabus</span>
                </div>
              </div>

              <h2 className="section-title" style={{ textAlign: 'left', fontSize: '1.5rem', marginBottom: '1rem' }}>Course Overview</h2>
              <p className="card-desc" style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem' }}>
                {selectedType.description}
              </p>

              <h2 className="section-title" style={{ textAlign: 'left', fontSize: '1.5rem', marginBottom: '1rem' }}>Terms & Prerequisites</h2>
              <p className="card-desc" style={{ fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem', padding: '1rem', background: 'var(--bg-secondary)', borderRadius: '8px', borderLeft: '4px solid var(--accent-color)' }}>
                {selectedType.terms_and_conditions || "Standard FOSSEE workshop prerequisites apply to this course module."}
              </p>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button className="cta-button" style={{ flex: 1, border: 'none', cursor: 'pointer' }} onClick={() => alert('Downloading official PDF syllabus wrapper...')}>
                  Download Syllabus PDF
                </button>
                <button className="btn-outline" style={{ flex: 1, cursor: 'pointer' }} onClick={() => { setActiveTab('Propose'); }}>
                  Propose this Course
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'Propose' && (
            <motion.div 
              key="propose"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'left' }}
            >
              <h2 className="section-title" style={{textAlign: 'center'}}>Submit a Course Proposal</h2>
              <p className="card-desc" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                Share your expertise! Fill out the curriculum requirements and an Administrator will verify your module.
              </p>
              
              <form className="glass-form" onSubmit={(e) => { e.preventDefault(); alert('Proposal UI Simulation Submitted Successfully!'); }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--card-bg)', padding: '2rem', borderRadius: '16px', border: '1px solid var(--glass-border)', boxShadow: 'var(--shadow-lg)' }}>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="topic" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>Workshop Topic</label>
                  <input id="topic" type="text" className="search-input" style={{ padding: '0.75rem 1rem' }} placeholder="e.g. Advanced Rust Development..." required />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="duration" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>Expected Duration (Days)</label>
                  <input id="duration" type="number" min="1" max="14" className="search-input" style={{ padding: '0.75rem 1rem' }} placeholder="Enter number of days..." required />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <label htmlFor="desc" style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>Curriculum Overview</label>
                  <textarea id="desc" rows="4" className="search-input" style={{ padding: '1rem', borderRadius: '16px', resize: 'vertical', fontFamily: 'inherit' }} placeholder="Briefly describe what students will learn..." required></textarea>
                </div>

                <button type="submit" className="cta-button" style={{ marginTop: '1rem', width: '100%', border: 'none', cursor: 'pointer' }}>
                  Submit Curriculum to Board
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Accessible Mobile Bottom Navigation Bar */}
      <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
        <button 
          className={`bottom-nav-item ${activeTab === 'Home' ? 'active' : ''}`}
          onClick={() => setActiveTab('Home')}
          aria-label="Dashboard Home"
          aria-current={activeTab === 'Home' ? 'page' : undefined}
        >
          <HomeIcon width={24} className="nav-icon" aria-hidden="true" />
          <span>Home</span>
        </button>
        <button 
          className={`bottom-nav-item ${activeTab === 'Statistics' ? 'active' : ''}`}
          onClick={() => setActiveTab('Statistics')}
          aria-label="Workshop Statistics"
          aria-current={activeTab === 'Statistics' ? 'page' : undefined}
        >
          <PresentationChartLineIcon width={24} className="nav-icon" aria-hidden="true" />
          <span>Statistics</span>
        </button>
        <button 
          className={`bottom-nav-item ${activeTab === 'Types' ? 'active' : ''}`}
          onClick={() => setActiveTab('Types')}
          aria-label="Workshop Types"
          aria-current={activeTab === 'Types' ? 'page' : undefined}
        >
          <BuildingOffice2Icon width={24} className="nav-icon" aria-hidden="true" />
          <span>Types</span>
        </button>
        <button 
          className={`bottom-nav-item ${activeTab === 'Propose' ? 'active' : ''}`}
          onClick={() => setActiveTab('Propose')}
          aria-label="Propose a Workshop"
          aria-current={activeTab === 'Propose' ? 'page' : undefined}
        >
          <PencilSquareIcon width={24} className="nav-icon" aria-hidden="true" />
          <span>Propose</span>
        </button>
      </nav>
    </div>
  )
}

export default App

