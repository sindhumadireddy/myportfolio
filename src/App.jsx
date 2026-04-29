import React, { useMemo, useRef } from "react";
import "./App.css";

const PROFILE = {
  name: "Sindhu",
  role: "Java Full Stack Engineer",
  location: "Texas, United States",
  phone: "(346) 537-8178",
  email: "sindhudev.in4@gmail.com",
  linkedin: "https://linkedin.com/in/sindhu234",
  resumeUrl: "./Resume.pdf",
  headline:
    "8+ years of experience delivering enterprise applications across banking, automotive, retail, and technology services with strong ownership across Java backend, Angular/React UI, cloud delivery, and production support.",
  valueProps: [
    "Java • Spring Boot • Microservices",
    "Angular • React • TypeScript",
    "AWS • GCP • Docker • Kubernetes",
    "REST APIs • Kafka • OAuth2/JWT",
    "LLM integrations and AI-enabled workflows",
  ],
};

const roleFocus = [
  "Open to Java Full Stack Roles",
  "Backend / Spring Boot Engineering",
  "Angular + React Enterprise UI",
  "Cloud-Native Microservices",
];

const summaryCards = [
  {
    title: "Enterprise Full Stack Delivery",
    text:
      "Hands-on across UI, APIs, service integrations, data access, deployment readiness, and production support for business-critical platforms.",
  },
  {
    title: "Backend & Microservices Ownership",
    text:
      "Strong experience designing secure Spring Boot services, REST APIs, event-driven integrations, validation layers, exception handling, and scalable service contracts.",
  },
  {
    title: "AI-Aware Engineering Mindset",
    text:
      "Interested in applying LLM integrations, prompt workflows, and AI-enabled features where they create measurable product and engineering value.",
  },
];

const skills = [
  {
    group: "Frontend",
    items: ["Angular", "React", "TypeScript", "JavaScript", "Redux", "NgRx", "HTML5", "CSS3", "Material UI", "Responsive UI"],
  },
  {
    group: "Backend",
    items: ["Java", "Java 17", "Spring Boot", "Spring MVC", "Spring Security", "Node.js", "REST APIs", "Microservices", "Hibernate", "JPA"],
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS", "GCP", "Azure", "Docker", "Kubernetes", "Jenkins", "GitHub", "CI/CD", "SonarQube", "Splunk"],
  },
  {
    group: "Data, Messaging & AI",
    items: ["MySQL", "PostgreSQL", "Oracle", "MongoDB", "Kafka", "RabbitMQ", "SQL", "PL/SQL", "LLM Integrations", "Prompt Workflows"],
  },
];

const experience = [
  {
    role: "Senior Software Developer",
    company: "First Citizens Bank",
    location: "Texas, United States",
    dates: "Dec 2023 – Present",
    accent: "01",
    bullets: [
      "Designed and enhanced secure Java/Spring Boot microservices supporting banking workflows, customer-facing capabilities, and internal operational platforms.",
      "Built reusable Angular and React UI modules with TypeScript, improving consistency, maintainability, and delivery speed across enterprise screens.",
      "Implemented REST API contracts, request validation, exception handling, audit logging, and role-based access controls for regulated financial workflows.",
      "Strengthened application security using Spring Security, OAuth2/JWT patterns, protected service endpoints, and controlled access for sensitive business operations.",
      "Improved production readiness through logging, monitoring, defect triage, release validation, and cross-functional coordination with QA, product, and DevOps teams.",
      "Supported cloud-aligned deployments using CI/CD pipelines, Docker-based packaging, and environment-specific configuration management.",
    ],
    tech: ["Java", "Spring Boot", "Angular", "React", "TypeScript", "REST APIs", "AWS", "Docker", "Jenkins", "OAuth2/JWT"],
  },
  {
    role: "Software Developer",
    company: "Volkswagen",
    location: "Rochester, MI",
    dates: "Feb 2022 – Nov 2023",
    accent: "02",
    bullets: [
      "Delivered enterprise web modules using Angular, React, and TypeScript for automotive business workflows, operational dashboards, and internal user journeys.",
      "Developed Spring Boot APIs and backend services to integrate distributed systems, improve data flow, and support reliable transaction processing.",
      "Refactored legacy components into cleaner reusable modules, reducing code duplication and improving long-term maintainability for feature teams.",
      "Applied Kafka-based and REST-based integration patterns to support asynchronous communication and resilient service-to-service workflows.",
      "Partnered with QA, product owners, and backend teams to troubleshoot defects, validate releases, and reduce production friction during deployments.",
      "Contributed to Jenkins pipeline execution, Docker packaging, environment validation, and release readiness activities.",
    ],
    tech: ["Angular", "React", "Java", "Spring Boot", "Kafka", "REST APIs", "Docker", "Jenkins"],
  },
  {
    role: "Software Developer",
    company: "American Eagle Outfitters",
    location: "Pittsburgh, PA",
    dates: "Jan 2020 – Feb 2022",
    accent: "03",
    bullets: [
      "Built responsive retail and e-commerce UI features using React, Angular, JavaScript, HTML5, and CSS3 for product, cart, checkout, and operational flows.",
      "Enhanced backend Java/Spring Boot services supporting catalog, order, inventory, and customer interaction workflows across high-traffic retail scenarios.",
      "Integrated REST APIs between frontend applications and backend services, improving data accuracy and reducing manual operational dependencies.",
      "Optimized page behavior, component rendering, and API usage to improve user experience during peak seasonal traffic and promotional events.",
      "Supported feature-flag-driven delivery, logging, monitoring, regression testing, and release coordination for production-ready enhancements.",
    ],
    tech: ["React", "Angular", "Java", "Spring Boot", "MySQL", "REST APIs", "Kafka", "CI/CD"],
  },
  {
    role: "Software Developer",
    company: "Iprism Technologies",
    location: "Hyderabad, India",
    dates: "Jul 2018 – Dec 2019",
    accent: "04",
    bullets: [
      "Developed Java-based application modules, REST API integrations, SQL queries, and frontend enhancements across early-stage enterprise delivery work.",
      "Created reusable UI screens using HTML, CSS, JavaScript, and framework-based components while ensuring clean data flow between UI and backend services.",
      "Worked with relational databases to write queries, support data validation, troubleshoot defects, and improve application reliability.",
      "Participated in Agile ceremonies, code reviews, Git-based development, unit testing, documentation, and production issue analysis.",
    ],
    tech: ["Java", "Spring", "SQL", "JavaScript", "HTML", "CSS", "Git", "JUnit"],
  },
];

const education = [
  { degree: "Master's in Information Technology", school: "University of Houston-Clear Lake" },
  { degree: "Bachelor's in Computer Science and Engineering", school: "Kakatiya University" },
];

function scrollTo(ref) {
  ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="section-header">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
      {subtitle && <span>{subtitle}</span>}
    </div>
  );
}

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

export default function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const experienceRef = useRef(null);
  const skillsRef = useRef(null);
  const educationRef = useRef(null);
  const contactRef = useRef(null);

  const nav = useMemo(
    () => [
      ["Home", homeRef],
      ["About", aboutRef],
      ["Experience", experienceRef],
      ["Skills", skillsRef],
      ["Education", educationRef],
      ["Contact", contactRef],
    ],
    []
  );

  return (
    <main className="portfolio-shell">
      <nav className="navbar">
        <button className="brand" onClick={() => scrollTo(homeRef)}>
          <span>SM</span>
          <strong>Portfolio</strong>
        </button>
        <div className="nav-links">
          {nav.map(([label, ref]) => (
            <button key={label} onClick={() => scrollTo(ref)}>
              {label}
            </button>
          ))}
        </div>
        <a className="nav-contact" href={`mailto:${PROFILE.email}`}>Contact</a>
      </nav>

      <section ref={homeRef} className="hero section-offset">
        <div className="hero-copy">
          <div className="status-badge">Open to Java Full Stack Roles</div>
          <h1>Hi, I&apos;m {PROFILE.name}</h1>
          <p>{PROFILE.headline}</p>
          <div className="role-grid">
            {roleFocus.map((role) => <div key={role}>{role}</div>)}
          </div>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => scrollTo(experienceRef)}>View My Experience</button>
            <a className="secondary-btn" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">Download Resume</a>
            <a className="secondary-btn" href={`mailto:${PROFILE.email}`}>Email Contact</a>
          </div>
        </div>

        <aside className="hero-panel">
          <div className="panel-glow" />
          <p className="panel-label">Professional Snapshot</p>
          <h2>{PROFILE.role}</h2>
          <div className="snapshot-list">
            <div><strong>8+</strong><span>Years of Enterprise Engineering</span></div>
            <div><strong>4</strong><span>Business Domains Delivered</span></div>
            <div><strong>Texas</strong><span>United States</span></div>
          </div>
          <div className="contact-stack">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={`tel:${PROFILE.phone}`}>{PROFILE.phone}</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn Profile</a>
          </div>
        </aside>
      </section>

      <section ref={aboutRef} className="section section-offset">
        <SectionHeader
          eyebrow="Professional Summary"
          title="Full-stack engineering depth with backend strength, modern UI delivery, and production ownership."
          subtitle="Positioned for Java Full Stack and backend-focused roles, with Angular, React, cloud, microservices, and AI-aware engineering capability."
        />
        <div className="summary-grid">
          {summaryCards.map((card) => (
            <article className="glass-card" key={card.title}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
        <div className="value-strip">
          {PROFILE.valueProps.map((item) => <Pill key={item}>{item}</Pill>)}
        </div>
      </section>

      <section ref={experienceRef} className="section section-offset">
        <SectionHeader
          eyebrow="Experience"
          title="Real company experience across banking, automotive, retail, and technology services."
        />
        <div className="timeline">
          {experience.map((job) => (
            <article className="experience-card" key={`${job.company}-${job.dates}`}>
              <div className="experience-top">
                <div>
                  <span className="count">{job.accent}</span>
                  <h3>{job.role}</h3>
                  <p>{job.company} • {job.location}</p>
                </div>
                <time>{job.dates}</time>
              </div>
              <ul>
                {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
              <div className="tech-row">
                {job.tech.map((tech) => <Pill key={tech}>{tech}</Pill>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={skillsRef} className="section section-offset">
        <SectionHeader eyebrow="Skills" title="Technology stack aligned to Java Full Stack, backend, cloud, and enterprise UI roles." />
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.group}>
              <h3>{skill.group}</h3>
              <div>
                {skill.items.map((item) => <Pill key={item}>{item}</Pill>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={educationRef} className="section section-offset">
        <SectionHeader eyebrow="Education" title="Education" />
        <div className="education-grid">
          {education.map((item) => (
            <article className="education-card" key={item.degree}>
              <span>🎓</span>
              <div>
                <h3>{item.degree}</h3>
                <p>{item.school}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section ref={contactRef} className="contact section-offset">
        <div>
          <p className="contact-eyebrow">Contact</p>
          <h2>Open to Java Full Stack Roles.</h2>
          <span>Java • Spring Boot • Angular • React • AWS/GCP • Microservices</span>
        </div>
        <div className="contact-actions">
          <a className="primary-btn" href={`mailto:${PROFILE.email}`}>Email Me</a>
          <a className="secondary-link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="secondary-link" href={PROFILE.resumeUrl} target="_blank" rel="noreferrer">Resume</a>
        </div>
      </section>
    </main>
  );
}
