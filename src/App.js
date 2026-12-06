import React, { useEffect, useState } from 'react';
import './styles/App.css';
import 'font-awesome/css/font-awesome.min.css';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

import profilePhoto from './backgrounds/arms.jpg';
import ibmLogo from './backgrounds/ibm.png';
import glidestoneLogo from './backgrounds/glidestone.svg';
import tallyrusLogo from './backgrounds/goat_tr.png';
import aggieworksLogo from './backgrounds/aggieworks.png';
import dahliLogo from './backgrounds/dahli.png';
import studyPlanLogo from './backgrounds/open-book.png';
import safeGrubLogo from './backgrounds/diet.png';
import sparkDefenseLogo from './backgrounds/treefire.png';
import threadingLogo from './backgrounds/multithread.png';
import pergiLogo from './backgrounds/yaypergi.png';

const experience = [
  {
    title: 'Backend Software Developer',
    organization: 'IBM',
    date: 'Summer 2024 — Present',
    logo: ibmLogo,
    markClass: 'mark-ibm',
    description:
      'Engineering frameworks that power IMS backend services while developing an AI-powered mainframe agent for the next generation of developers.',
    highlights: [
      'Engineered Java frameworks powering IMS Connect applications and OTMA databases.',
      'Created diagnostic method classes on z/OS using Assembly and PL/X.',
      'Deployed and managed virtual machines, led lifecycle testing, and automated test workflows.',
    ],
    link: 'https://www.linkedin.com/in/gautham-pandian/',
  },
  {
    title: 'Software Engineer',
    organization: 'Glidestone',
    date: 'Present',
    logo: glidestoneLogo,
    markClass: 'mark-glidestone',
    description:
      'Build and modernize applications, legacy systems, and software infrastructure that businesses and institutions rely on to run their operations.',
    link: 'https://www.glidestone.co/',
  },
  {
    title: 'Founding Engineer',
    organization: 'Tallyrus',
    date: 'January 2022 — Present',
    logo: tallyrusLogo,
    markClass: 'mark-tallyrus',
    description:
      'Built an AI platform for bulk document analysis, structured evaluation, and repeatable scoring across large file sets.',
    highlights: [
      'Built the MERN product with OpenAI and Google AI APIs, Vercel AI SDK, AWS S3, and Stripe.',
      'Created mass-analysis workflows for individuals and enterprise teams.',
      'Supported 200+ users and medical-report screening for law firms.',
    ],
    link: 'https://github.com/Gauthampdn/Tallyrusv2',
  },
  {
    title: 'Software Engineer',
    organization: 'AggieWorks · Clubly',
    date: '2023',
    logo: aggieworksLogo,
    markClass: 'mark-aggieworks',
    description:
      'Led frontend work for a campus club discovery product serving the UC Davis community.',
    highlights: [
      'Designed and implemented the landing experience using React, Astro, and Figma.',
      'Created a responsive framework for presenting and discovering campus organizations.',
    ],
    link: 'https://clubly.org/aggieworks',
  },
];

const projects = [
  {
    title: 'Dahli · MCP Wallet',
    organization: 'AI infrastructure',
    date: 'Featured',
    logo: dahliLogo,
    markClass: 'mark-dahli',
    description:
      'A secure MCP proxy and AI command center that consolidates multiple servers behind one interface while preserving every tool namespace.',
    highlights: ['JSON-RPC 2.0 routing', 'SSE-aware streaming', 'Multi-server tool collision resolution'],
    link: 'https://dahli.ai/',
  },
  {
    title: 'AI Study Planner',
    organization: 'React · OpenAI API',
    date: 'AI',
    logo: studyPlanLogo,
    markClass: 'mark-study',
    description:
      'Generates a detailed study plan from a learner’s topic and available time.',
    link: 'https://github.com/Gauthampdn/AIStudyPlan',
  },
  {
    title: 'SafeGrub',
    organization: 'Computer vision · Accessibility',
    date: 'HackDavis',
    logo: safeGrubLogo,
    markClass: 'mark-safegrub',
    description:
      'Scans food packaging, identifies common allergens, and reads ingredients aloud for visually impaired users.',
    link: 'https://github.com/Gauthampdn/hackdavis2023',
  },
  {
    title: 'Pergi.app',
    organization: 'Prompt productivity',
    date: 'Founder',
    logo: pergiLogo,
    markClass: 'mark-pergi',
    description:
      'A prompt assistant built to organize, reuse, and streamline everyday ChatGPT workflows.',
    link: 'https://pergi.app/',
  },
  {
    title: 'Clubly',
    organization: 'Astro · Figma',
    date: 'Campus',
    logo: aggieworksLogo,
    markClass: 'mark-aggieworks',
    description:
      'A clear, responsive landing experience for discovering and managing UC Davis student clubs.',
    link: 'https://clubly.org/aggieworks',
  },
  {
    title: 'SparkDefense',
    organization: 'Raspberry Pi · Twilio',
    date: 'IoT',
    logo: sparkDefenseLogo,
    markClass: 'mark-spark',
    description:
      'A fire-detection and community alerting system designed to quickly warn nearby residents and devices.',
    link: 'https://devpost.com/software/spark-defense',
  },
  {
    title: 'Multithreading System',
    organization: 'C · Operating systems',
    date: 'Systems',
    logo: threadingLogo,
    markClass: 'mark-threading',
    description:
      'A user-level thread library with queues, semaphores, round-robin scheduling, preemption, and test coverage.',
    link: 'https://github.com/Gauthampdn/ECS150P2',
  },
];

const passions = [
  {
    title: 'Game Design · CHUD Island',
    organization: 'Godot · GMTK Game Jam',
    date: '2026',
    icon: 'fa-gamepad',
    markClass: 'mark-game',
    description:
      'Designing a hand-drawn survival supply-chain game where crash-landed survivors race to build a rescue satellite while everything goes wrong.',
    highlights: ['Systems design and balancing', 'Hand-drawn art direction', 'Gameplay scripting and testing'],
    link: 'https://github.com/Gauthampdn/gmtk-gamejam-2026',
  },
  {
    title: 'Boxing',
    organization: 'Training · Discipline',
    date: 'Practice',
    icon: 'fa-hand-rock-o',
    markClass: 'mark-boxing',
    description:
      'A practice in focus, resilience, and staying composed while solving fast-moving problems.',
  },
  {
    title: 'Swimming',
    organization: 'Endurance · Recovery',
    date: 'Practice',
    icon: 'fa-tint',
    markClass: 'mark-swim',
    description:
      'Distance, rhythm, and the kind of quiet repetition that makes difficult work feel natural.',
  },
  {
    title: 'Fitness & Content',
    organization: 'Big Baby G',
    date: 'Creator',
    icon: 'fa-youtube-play',
    markClass: 'mark-content',
    description:
      'Documenting workouts, progress, and the creative side of building a consistent fitness practice.',
    link: 'https://github.com/Gauthampdn/bigbabyg',
  },
];

const skills = {
  Languages: ['C/C++', 'Python', 'Java', 'JavaScript', 'TypeScript', 'Go', 'SQL', 'HTML/CSS', 'Assembly', 'PL/X'],
  'Product & AI': ['React', 'Node.js', 'Express', 'LangChain', 'MCP'],
  'Data & Cloud': ['MongoDB', 'Mongoose', 'Redis', 'Firebase', 'AWS S3', 'Docker', 'CI/CD', 'Virtual machines', 'Stripe'],
  Systems: ['REST APIs', 'OAuth 2.0', 'JSON-RPC 2.0', 'TCP/IP', 'SSE', 'WebRTC', 'Linux', 'z/OS'],
  Workflow: ['Git', 'Figma', 'Shell scripting', 'Test automation', 'OCR'],
};

const resumePdfUrl = 'https://docs.google.com/document/d/1v2xoPD1XWsAJTneB7V16rr8TYmp_jKAWXR2Se5Jouuo/export?format=pdf';

function Mark({ item }) {
  return (
    <div className={`entry-mark ${item.markClass || ''}`} aria-hidden="true">
      {item.logo ? <img src={item.logo} alt="" /> : <i className={`fa ${item.icon}`} />}
    </div>
  );
}

function Timeline({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article className="timeline-item" key={`${item.title}-${item.organization}`}>
          <Mark item={item} />
          <div className="timeline-copy">
            <div className="timeline-heading">
              <div>
                <h3>{item.title}</h3>
                <p className="timeline-meta">{item.organization}</p>
              </div>
              <span className="timeline-date">{item.date}</span>
            </div>
            <p>{item.description}</p>
            {item.highlights && (
              <ul>
                {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            {item.link && (
              <a className="text-link" href={item.link} target="_blank" rel="noreferrer">
                View details <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function ProfilePanel({ mobile = false, closeMenu }) {
  return (
    <aside className={mobile ? 'profile-panel mobile-profile' : 'profile-panel desktop-profile'}>
      <div className="profile-content">
        <img className="profile-photo" src={profilePhoto} alt="Gautham Pandian" />
        <div>
          <p className="eyebrow">Software Engineer</p>
          <h1>Gautham Pandian</h1>
          <p className="profile-line">Building and modernizing business software, from backend systems to AI products and secure MCP infrastructure.</p>
        </div>

        <div className="profile-facts">
          <p><i className="fa fa-map-marker" aria-hidden="true" /> SF, Bay Area</p>
          <p><i className="fa fa-code" aria-hidden="true" /> 10 years coding experience</p>
          <p><i className="fa fa-bolt" aria-hidden="true" /> AI, backend & systems</p>
          <p><i className="fa fa-graduation-cap" aria-hidden="true" /> UC Davis CSE · June 2025</p>
        </div>
      </div>

      <div className="profile-actions">
        <div className="social-row">
          <a href="https://linkedin.com/in/gautham-pandian/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <i className="fa fa-linkedin-square" aria-hidden="true" />
          </a>
          <a href="https://github.com/Gauthampdn/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <i className="fa fa-github" aria-hidden="true" />
          </a>
        </div>
        <div className="action-row">
          <a className="download-button" href={resumePdfUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            <i className="fa fa-download" aria-hidden="true" /> Download CV
          </a>
          <a className="email-button" href="mailto:gauthampdn@gmail.com" aria-label="Email Gautham Pandian" onClick={closeMenu}>
            <i className="fa fa-envelope-o" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState('experience');
  const [menuOpen, setMenuOpen] = useState(false);
  const tabOrder = ['experience', 'projects', 'passion'];
  const tabContent = { experience, projects, passion: passions };

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -68 },
      duration: 1.2,
      easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
      smoothWheel: true,
    });

    return () => lenis.destroy();
  }, []);

  const handleTabKey = (event, index) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + tabOrder.length) % tabOrder.length;
    setActiveTab(tabOrder[nextIndex]);
    document.getElementById(`tab-${tabOrder[nextIndex]}`)?.focus();
  };

  return (
    <div className="site-shell">
      <div className="portfolio-card">
        <ProfilePanel />

        <div className="content-column">
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close profile menu' : 'Open profile menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>

          {menuOpen && <ProfilePanel mobile closeMenu={() => setMenuOpen(false)} />}

          <main>
            <section className="section-block about-section" id="about">
              <p className="section-kicker">01 · Profile</p>
              <h2>About</h2>
              <p className="lead-copy">
                I’m a software developer with over a decade of experience across object-oriented systems,
                full-stack products, and applied AI. At IBM, I engineer frameworks that power IMS backend services
                and develop an AI-powered mainframe agent. I also build internal applications and modernize the
                legacy systems and infrastructure that organizations rely on day to day. As the founding engineer
                at Tallyrus, I built an AI tool that evaluates large document sets against consistent, customizable
                rubrics. My other projects focus on mainframe automation and secure AI and MCP infrastructure,
                including Dahli’s multi-server workflows.
              </p>
              <div className="quick-skills" aria-label="Key skills">
                {['Backend systems', 'AI product development', 'MCP architecture', 'Full-stack engineering', 'Developer tooling'].map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </section>

            <section className="section-block work-section" id="work">
              <p className="section-kicker">02 · Selected work</p>
              <div className="tab-list" role="tablist" aria-label="Experience, projects, and passions">
                {tabOrder.map((tab, index) => (
                  <button
                    id={`tab-${tab}`}
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab}
                    aria-controls="work-panel"
                    className={activeTab === tab ? 'active' : ''}
                    onClick={() => setActiveTab(tab)}
                    onKeyDown={(event) => handleTabKey(event, index)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div key={activeTab} id="work-panel" className="tab-panel" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
                <Timeline items={tabContent[activeTab]} />
              </div>
            </section>

            <section className="section-block" id="education">
              <p className="section-kicker">03 · Foundation</p>
              <h2>Education</h2>
              <div className="education-card">
                <div>
                  <p className="education-school">University of California, Davis</p>
                  <h3>B.S. Computer Science & Engineering</h3>
                  <p>College of Engineering</p>
                </div>
              </div>
              <div className="achievement-list">
                {['UCSC Slug Tank · 1st place', 'Monterey Bay Startup Challenge · Winner', 'UC Davis PLASMA · 3rd place', 'Regents Scholar', 'University Honors Program', 'Engineering Dean’s Honor List', 'Yale Science & Engineering Award'].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </section>

            <section className="section-block" id="skills">
              <p className="section-kicker">04 · Toolkit</p>
              <h2>Skills</h2>
              <div className="skill-groups">
                {Object.entries(skills).map(([group, items]) => (
                  <div className="skill-group" key={group}>
                    <h3>{group}</h3>
                    <div className="skill-pills">
                      {items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <footer className="site-footer">
              <p>Designed and built by Gautham Pandian.</p>
              <a href="#about">Back to top ↑</a>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
