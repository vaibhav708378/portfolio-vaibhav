import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight, ArrowUpRight, Award, BriefcaseBusiness, Code2, Database,
  Download, Layers3, Mail, Menu, Send, X
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import Background from './components/Background';
import TextPressure from './components/TextPressure';
import ScrollFloat from './components/ScrollFloat';
import './App.css';
import './theme.css';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  ['Frontend', ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Tailwind CSS'], Code2],
  ['Backend', ['Node.js', 'Java', 'Python'], Layers3],
  ['Database', ['MySQL', 'MongoDB', 'SQL'], Database],
  ['Cloud', ['AWS'], Award],
  ['Programming', ['Java', 'Python', 'JavaScript', 'C++'], Code2],
  ['Developer Tools', ['Git', 'GitHub', 'VS Code'], BriefcaseBusiness]
];

const projects = [
  ['01', 'VoiceShield AI', 'VoiceShield AI explores a layered approach to identifying suspicious audio and supporting safer voice interactions. It combines audio preprocessing, deepfake classification, risk analysis, backend services, and a web-based interface.', ['Python', 'PyTorch', '	FastAPI', 'React.js', 'MongoDB'], 'cyan', 'https://github.com/vaibhav708378/VoiceShield-AI'],
  ['02', 'HireMatch-AI', 'An explainable recruitment and career platform for candidates and recruiters. Candidates can analyze resumes, compare them with job requirements, find live recruiter postings, track applications, and practice interviews. Recruiters can publish jobs, review applicants, and screen resumes in batches.', ['FastAPI', 'React', 'MongoDB', 'spaCy', 'Scikit-learn'], 'violet', 'https://github.com/vaibhav708378/HireMatch-AI'],
  ['03', 'Doom Wolfenstein', 'Classic Doom/Wolfenstein inspired game developed in Python using raycasting, sprite rendering, and collision detection.', ['Python', 'Pygame'], 'orange', 'https://github.com/vaibhav708378/Doom-Wolfenstein-'],
  ['04', 'Fraud Detection Analysis', 'A complete end-to-end Fraud Detection Analysis project using Python, SQL, and Machine Learning to identify fraudulent transactions. This project includes data preprocessing, exploratory data analysis (EDA), feature engineering, model training, anomaly detection, and performance evaluation.', ['Python', 'Pandas', 'NumPy', '	Scikit-learn', '	MySQL'], 'lime', 'https://github.com/vaibhav708378/Fraud-Detection-Analysis'],
  ['05', 'Bank Management System', 'Java desktop application for customer account management with secure database connectivity and streamlined CRUD operations.', ['Java', 'Swing', 'MySQL', 'JDBC'], 'violet', 'https://github.com/vaibhav708378/Bank-Management-System']
];

const resumeUrl = `${process.env.PUBLIC_URL || ''}/Vaibhav_Resume.pdf`;

const profiles = [
  [Code2, 'GitHub', 'https://github.com/vaibhav708378'],
  [Code2, 'LeetCode', 'https://leetcode.com/u/Vaibhav_7083/'],
  [BriefcaseBusiness, 'LinkedIn', 'https://www.linkedin.com/in/vaibhav708378'],
  [Download, 'Resume', resumeUrl, true]
];

const experiences = [
  ['AWS', 'AWS Data Engineering Internship', 'Explored cloud data pipelines, data storage, and modern AWS data engineering practices.'],
  ['CE', 'Celonis Business Analyst Virtual Internship', 'Worked through process mining concepts and data-driven business analysis scenarios.'],
  ['AI', 'Google AI-ML Virtual Internship', 'Built foundational understanding of AI, machine learning, and applied model workflows.']
];

function App() {

  const formRef = useRef(null);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState('');

  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const appRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.nav', { y: -32, opacity: 0, duration: 0.8, ease: 'power3.out' });
      gsap.from('.hero-eyebrow, .hero-role, .hero-copy, .hero-actions, .hero-meta', {
        y: 28, opacity: 0, duration: 0.9, stagger: 0.12, delay: 0.25, ease: 'power3.out'
      });
      gsap.utils.toArray('.reveal').forEach((item) => {
        gsap.from(item, { y: 45, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 84%' } });
      });
      ScrollTrigger.create({
        start: 30,
        onUpdate: (self) => document.querySelector('.nav')?.classList.toggle('scrolled', self.scroll() > 30)
      });
    }, appRef);
    return () => ctx.revert();
  }, []);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActive(id); setMenuOpen(false);
  };

  return (
    <main ref={appRef} className="app">
      <div className="galaxy"><Background /></div>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <nav className="nav">
        <button className="brand" onClick={() => navigate('home')} aria-label="Go to home">VP<span>.</span></button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'contact'].map((id) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => navigate(id)}>{id}</button>
          ))}
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
      </nav>

      <section id="home" className="hero section-shell">
        <div className="hero-topline"><span className="hero-eyebrow"><i /> Available for opportunities</span><span className="hero-location">Pune, India · 18.5204° N</span></div>
        <div className="pressure-wrap"><TextPressure text="VAIBHAV PATIL" className="hero-name" textColor="#FED7A5" minFontSize={32} width weight italic={false} /></div>
        <div className="hero-bottom">
          <div><p className="hero-role">FULL STACK <em>DEVELOPER</em></p><p className="hero-copy">I build scalable, responsive, and modern web applications while continuously exploring AI, machine learning, and cloud technologies.</p></div>
          <div className="hero-actions"><button className="button primary" onClick={() => navigate('projects')}>View projects <ArrowDownRight /></button><a className="button ghost" href={resumeUrl} download="Vaibhav-Patil-Resume.pdf">Download Resume <Download /></a><button className="button ghost" onClick={() => navigate('contact')}>Let’s talk <ArrowUpRight /></button></div>
        </div>
        <div className="hero-meta"><span>React Developer</span><span>Java Developer</span><span>Data Engineer</span><span>Python Developer</span></div>
        <button className="scroll-cue" onClick={() => navigate('about')}>Scroll to explore <span>↓</span></button>
      </section>

      <section id="about" className="section about section-shell">
        <div className="section-index">( 01 — ABOUT )</div>
        <ScrollFloat containerClassName="section-title reveal">ABOUT ME</ScrollFloat>
        <div className="about-grid reveal"><p className="display-copy">Building useful digital experiences at the intersection of <em>engineering</em> and curiosity.</p><div><p>I am a Computer Science student and Full Stack Developer passionate about building responsive web applications and solving real-world problems through software development.</p><p>I enjoy learning new technologies, building AI-powered applications, and continuously improving my development skills through internships, personal projects, and coding practice.</p><a className="text-link" href="#contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }}>More about me <ArrowUpRight /></a></div></div>
      </section>

      <section id="skills" className="section section-shell">
        <div className="section-index">( 02 — TOOLKIT )</div>
        <ScrollFloat containerClassName="section-title reveal">TECH STACK</ScrollFloat>
        <div className="skills-grid reveal">{skills.map(([title, items, Icon], index) => <article className="skill-card" key={title}><div className="card-top"><span>0{index + 1}</span><Icon /></div><h3>{title}</h3><div className="tags">{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section id="projects" className="section section-shell">
        <div className="section-index">( 03 — SELECTED WORK )</div>
        <ScrollFloat containerClassName="section-title reveal">PROJECTS</ScrollFloat>
        <div className="project-list reveal">{projects.map(([number, title, copy, tags, color, repository]) => <article className={`project project-${color}`} key={title}><div className="project-number">{number}</div><div className="project-content"><h3>{title}</h3><p>{copy}</p><div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div><div className="project-links"><a href={repository} target="_blank" rel="noreferrer" aria-label={`${title} source`}><Code2 /></a><a href="#contact" onClick={(e) => {e.preventDefault(); navigate('contact');}} aria-label={`${title} demo`}><ArrowUpRight /></a></div></article>)}</div>
      </section>

      <section id="experience" className="section section-shell">
        <div className="section-index">( 04 — EXPERIENCE )</div>
        <ScrollFloat containerClassName="section-title reveal">THE JOURNEY</ScrollFloat>
        <div className="timeline reveal">{experiences.map(([mark, title, copy], i) => <article className="timeline-item" key={title}><div className="timeline-mark">{mark}</div><div><span>2025 · Virtual Internship</span><h3>{title}</h3><p>{copy}</p></div><span className="timeline-count">0{i + 1}</span></article>)}</div>
      </section>

      <section id="certifications" className="section section-shell">
        <div className="section-index">( 05 — RECOGNITION )</div>
        <ScrollFloat containerClassName="section-title reveal">CERTIFICATIONS</ScrollFloat>
        <div className="cert-grid reveal">{['AWS Academy', 'Celonis', 'Google AI-ML'].map((name, i) => <article className="cert-card" key={name}><Award /><span>Credential / 0{i + 1}</span><h3>{name}</h3><ArrowUpRight /></article>)}</div>
      </section>

      <section className="profiles section-shell reveal" aria-label="Coding profiles"><p>FIND ME ONLINE</p>{profiles.map(([Icon, name, href, download]) => <a href={href} key={name} {...(download ? { download: 'Vaibhav-Patil-Resume.pdf' } : { target: '_blank', rel: 'noreferrer' })}><Icon /><span>{name}</span><ArrowUpRight /></a>)}</section>

      <section id="contact" className="contact section-shell">
        <div className="section-index">( 06 — START A CONVERSATION )</div>
        <ScrollFloat containerClassName="section-title contact-title reveal">CONTACT</ScrollFloat>
        <div className="contact-grid reveal"><div><p className="display-copy">Have an idea? <em>Let’s make it real.</em></p><p>Whether it’s an internship, a project, or just a thoughtful conversation — my inbox is open.</p><div className="socials"><a href="https://github.com/vaibhav708378" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 /></a><a href="https://www.linkedin.com/in/vaibhav708378" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness /></a><a href="mailto:vp702060@gmail.com" aria-label="Email"><Mail /></a><a href="https://www.instagram.com/vaibhav7083_/" target="_blank" rel="noreferrer" aria-label="Instagram"><Send /></a></div></div>
        <form
        ref={formRef}
        onSubmit={async (e) => {
          e.preventDefault();

          setSending(true);
          setStatus('');

          try {
            await emailjs.sendForm(
              'service_8fcsf4d',
              'template_6c10rim',
              formRef.current,
              {
                publicKey: 'zKDRjEyZAO9mhkE_8',
              }
            );

            setStatus('Message sent successfully!');
            formRef.current.reset();

          } catch (error) {
            console.error('Email error:', error);
            setStatus('Failed to send message. Please try again.');
          } finally {
            setSending(false);
          }
        }}
      >
        <label>
          Name
          <input
            type="text"
            name="from_name"
            placeholder="Your name"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="from_email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Message
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            rows="4"
            required
          />
        </label>

        <button
          className="button primary"
          type="submit"
          disabled={sending}
        >
          {sending ? 'Sending...' : 'Send message'}
          <Send />
        </button>

        {status && <p role="status">{status}</p>}
      </form>
</div>
      </section>
      <footer className="footer section-shell"><span>© 2026 VAIBHAV PATIL</span><span>Designed & developed with React + GSAP</span><button onClick={() => navigate('home')}>Back to top ↑</button></footer>
    </main>
  );
}

export default App;
