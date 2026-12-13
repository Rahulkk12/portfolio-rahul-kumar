import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowDown, ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { getPortfolioData } from "../lib/portfolio-data";
import ContactForm from "./ContactForm";

async function HomeContent() {
  const { certificates, profile, projects, skillGroups } = await getPortfolioData();
  return (
    <main>
      <nav className="nav" aria-label="Primary navigation">
        <Link className="brand" href="#top" aria-label="Rahul Kumar home">
          <span>RK</span>
        </Link>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
      </nav>

      <section className="hero" id="top">
        <div className="hero-grid" />
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> Available for opportunities</p>
          <h1><span>RAHUL</span><br />KUMAR</h1>
          <p className="hero-role">AI / LLM ENGINEER</p>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my projects <ArrowDown size={17} /></a>
            <a className="button button-secondary" href="/Rahul-Kumar-Resume.pdf" download>Download resume <Download size={17} /></a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-ring ring-a" />
          <div className="portrait-ring ring-b" />
          <Image src="/rahul-kumar.png" alt="Rahul Kumar" fill priority sizes="(max-width: 800px) 80vw, 44vw" className="portrait" />
          <div className="floating-tag tag-one"><span>01</span> RAG Systems</div>
          <div className="floating-tag tag-two"><span>02</span> AI Agents</div>
        </div>
        <div className="scroll-line"><span>SCROLL</span><i /></div>
      </section>

      <section className="marquee" aria-label="Specialties">
        <div>
          <span>AGENTIC AI</span><b>✦</b><span>RAG</span><b>✦</b><span>LLM ENGINEERING</span><b>✦</b><span>FULL-STACK</span><b>✦</b>
          <span>AGENTIC AI</span><b>✦</b><span>RAG</span><b>✦</b><span>LLM ENGINEERING</span><b>✦</b><span>FULL-STACK</span><b>✦</b>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-heading">
          <p>01 / ABOUT</p>
          <h2>Building intelligence<br /><em>that works.</em></h2>
        </div>
        <div className="about-grid">
          <div className="about-photo">
            <Image src="/rahul-kumar.png" alt="Rahul Kumar portrait" fill sizes="(max-width: 800px) 90vw, 42vw" />
          </div>
          <div className="about-copy">
            <p className="lead">{profile.about}</p>
            <p>I am focused on practical AI engineering: reliable retrieval, tool-using agents, structured extraction and clean, maintainable applications. I enjoy turning complex ideas into focused products people can actually use.</p>
            <div className="education">
              <span>EDUCATION</span>
              <strong>Bachelor of Computer Applications</strong>
              <p>Artificial Intelligence &amp; Machine Learning<br />Presidency University · 2024–2027</p>
            </div>
            <div className="fact-row">
              <div><strong>Bengaluru</strong><span>Location</span></div>
              <div><strong>BCA (AI &amp; ML)</strong><span>Current focus</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-heading projects-heading">
          <p>02 / SELECTED WORK</p>
          <h2>Built to solve.<br /><em>Designed to scale.</em></h2>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <Link className={`project-card project-${index + 1}`} href={`/projects/${project.slug}`} key={project.slug} style={{ "--accent": project.accent } as React.CSSProperties}>
              <div className="project-visual">
                <div className="terminal">
                  <div className="terminal-bar"><i /><i /><i /></div>
                  <div className="terminal-code">
                    <span>01</span><b>{project.title.toLowerCase().replaceAll(" ", "_")}</b>
                    <span>02</span><b>initialize(system)</b>
                    <span>03</span><b>status: <em>{project.status.toLowerCase()}</em></b>
                  </div>
                </div>
                <div className="project-number">0{index + 1}</div>
              </div>
              <div className="project-info">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.subtitle}</span>
                <ArrowUpRight className="project-arrow" size={22} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-heading">
          <p>03 / CAPABILITIES</p>
          <h2>Tools for building<br /><em>what&apos;s next.</em></h2>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-index">0{index + 1}</div>
              <h3>{group.title}</h3>
              <div>{group.items.map(item => <span key={item}>{item}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="section timeline">
        <div className="section-heading">
          <p>04 / EXPERIENCE</p>
          <h2>Milestones &amp;<br /><em>recognition.</em></h2>
        </div>
        <div className="timeline-grid">
          <article><span>2026</span><h3>1st Place — IoT NEXUS</h3><p>IoT-Based Hackathon · Presidency University</p></article>
          <article><span>2026</span><h3>Swim with TinyFish</h3><p>Participant · Ignite Room</p></article>
          <article><span>2025</span><h3>Replit Vibeathon</h3><p>AI/ML Team Core Member · 36-hour MVP</p></article>
        </div>
      </section>

      <section className="section certificates">
        <div className="section-heading">
          <p>05 / CERTIFICATIONS</p>
          <h2>Learning, continuously.</h2>
        </div>
        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <article key={certificate}><span>0{index + 1}</span><h3>{certificate}</h3></article>
          ))}
        </div>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow"><span /> Start a conversation</p>
          <h2>Have an idea?<br /><em>Let&apos;s build it.</em></h2>
        </div>
        <ContactForm />
        <div className="contact-meta">
          <p><MapPin size={16} /> {profile.location}</p>
          <p><Phone size={16} /> {profile.phone}</p>
        </div>
        <div className="socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">GH</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">IN</a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail /></a>
        </div>
      </section>

      <footer><p>© 2026 Rahul Kumar</p><a href="#top">Back to top <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<main className="loading-page" aria-label="Loading portfolio" />}>
      <HomeContent />
    </Suspense>
  );
}
