import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import logo from "./assets/inovent_logo_no_background.png";
import "./styles.css";

const pages = [
  { key: "home", label: "Home" },
  { key: "services", label: "Services" },
  { key: "about", label: "About" },
  { key: "projects", label: "Projects" },
  { key: "team", label: "Team" },
  { key: "contact", label: "Contact" },
];

const services = [
  {
    title: "Website Design & Development",
    text: "Corporate websites, startup landing pages, ecommerce-ready layouts, dashboards, portfolios, and custom web platforms designed for speed, trust, and conversion.",
    deliverables: ["Responsive UI", "Frontend development", "CMS or admin panel", "Deployment support"],
    icon: "web",
  },
  {
    title: "Mobile App Development",
    text: "Modern mobile experiences for service businesses, institutions, student projects, and startup products with clean interfaces and practical features.",
    deliverables: ["Android app UI", "API integration", "Authentication", "Release guidance"],
    icon: "mobile",
  },
  {
    title: "Software Development",
    text: "Custom business software, management systems, automation tools, reporting dashboards, and workflow solutions built around real operational needs.",
    deliverables: ["Requirement analysis", "Database design", "Backend system", "Testing and support"],
    icon: "code",
  },
  {
    title: "Digital Marketing",
    text: "Growth-focused campaign planning, ad creatives, social content, audience targeting, analytics review, and practical marketing execution.",
    deliverables: ["Campaign strategy", "Ad copy", "Creative direction", "Performance reporting"],
    icon: "chart",
  },
  {
    title: "Social Media Management",
    text: "Professional social presence for brands through content calendars, captions, page setup, post design, publishing, and engagement planning.",
    deliverables: ["Monthly content plan", "Caption writing", "Post design", "Page optimization"],
    icon: "share",
  },
  {
    title: "Branding & Graphic Design",
    text: "Visual identity and business materials that make companies look credible across digital and print channels.",
    deliverables: ["Logo direction", "Brand colors", "Business profile", "Marketing designs"],
    icon: "brand",
  },
  {
    title: "UI/UX Design",
    text: "User-focused product design for apps, websites, dashboards, and prototypes with clear user flows and polished screens.",
    deliverables: ["Wireframes", "High-fidelity UI", "Prototype", "Design handoff"],
    icon: "layers",
  },
  {
    title: "SEO Optimization",
    text: "Search visibility support through technical fixes, keyword structure, metadata, page speed improvements, and content planning.",
    deliverables: ["SEO audit", "Keyword mapping", "On-page SEO", "Performance checks"],
    icon: "search",
  },
  {
    title: "Technical Support",
    text: "Reliable support for websites, hosting, domain setup, bug fixing, maintenance, migration, email setup, and system troubleshooting.",
    deliverables: ["Bug fixing", "Hosting support", "Maintenance", "Security basics"],
    icon: "support",
  },
  {
    title: "Business Consulting",
    text: "Practical technology and growth guidance for founders, students, institutions, and organizations planning digital products or services.",
    deliverables: ["Business model review", "Digital roadmap", "Tool selection", "Growth planning"],
    icon: "briefcase",
  },
  {
    title: "Academic & University Project Support",
    text: "Final year project support with planning, design, coding, database, documentation, deployment, and presentation preparation.",
    deliverables: ["Project idea", "Full development", "Documentation", "Demo preparation"],
    icon: "cap",
  },
  {
    title: "Research & Development Solutions",
    text: "Prototype development, technical research support, proof-of-concept systems, and innovation-focused experimentation.",
    deliverables: ["Prototype", "Feasibility check", "Technical document", "Demo build"],
    icon: "lab",
  },
];

const audiences = [
  "Startups",
  "Small & Medium Businesses",
  "Entrepreneurs",
  "Educational Institutions",
  "University Students",
  "Organizations",
];

const team = [
  {
    name: "Engineering Leadership",
    role: "Project Strategy & Technical Direction",
    degree: "BSc Engineering Background",
    bio: "Plans product scope, architecture, delivery timeline, and quality standards so every project has a clear technical path.",
    skills: ["System planning", "Client communication", "Project management"],
  },
  {
    name: "Frontend Engineering Team",
    role: "React, UI Development & Responsive Web",
    degree: "BSc Engineers",
    bio: "Builds modern interfaces for websites, dashboards, landing pages, and web applications with mobile-first responsiveness.",
    skills: ["React", "JavaScript", "HTML/CSS", "UI implementation"],
  },
  {
    name: "Backend Engineering Team",
    role: "NodeJS, API, Database & Business Logic",
    degree: "BSc Engineers",
    bio: "Develops secure APIs, database structures, admin panels, authentication flows, and scalable server-side features.",
    skills: ["NodeJS", "REST API", "Database", "Security basics"],
  },
  {
    name: "Mobile App Team",
    role: "Android & Cross-Platform App Development",
    degree: "BSc Engineers",
    bio: "Creates mobile app experiences for startups, student projects, service platforms, and internal organization tools.",
    skills: ["Mobile UI", "API integration", "App testing", "Release support"],
  },
  {
    name: "Creative & Branding Team",
    role: "UI/UX, Brand Identity & Graphic Design",
    degree: "Design + Engineering Collaboration",
    bio: "Shapes polished brand visuals, social media creatives, interface layouts, and business presentation materials.",
    skills: ["UI/UX", "Branding", "Graphic design", "Content layout"],
  },
  {
    name: "Digital Growth Team",
    role: "Marketing, SEO & Social Media Management",
    degree: "Technology-Focused Growth Team",
    bio: "Handles campaign planning, social media content, SEO basics, audience positioning, and growth communication.",
    skills: ["SEO", "Content strategy", "Digital ads", "Analytics"],
  },
];

const caseStudies = [
  {
    title: "Startup Business Website",
    category: "Website Development",
    text: "A professional online presence with service pages, lead capture, responsive layout, SEO structure, and launch support.",
  },
  {
    title: "University Final Year System",
    category: "Academic Project",
    text: "Full project support including proposal, UI, database, backend, frontend, documentation, and presentation demo.",
  },
  {
    title: "Service Business Growth Package",
    category: "Marketing & Branding",
    text: "Brand visuals, social media content plan, page optimization, campaign copy, and conversion-focused landing page.",
  },
];

const process = [
  ["01", "Discovery", "We understand your goals, audience, timeline, budget, and expected outcome."],
  ["02", "Planning", "We define scope, features, content, technology stack, milestones, and responsibilities."],
  ["03", "Design", "We prepare the brand direction, UI/UX structure, screens, and user journey."],
  ["04", "Development", "Our engineers build the website, app, software, backend, or project prototype."],
  ["05", "Testing", "We check responsiveness, usability, bugs, performance, and presentation readiness."],
  ["06", "Launch & Growth", "We support deployment, marketing, SEO, maintenance, and next-stage improvements."],
];

function Icon({ name }) {
  const paths = {
    web: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" /></>,
    mobile: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
    code: <><path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 4l-4 16" /></>,
    chart: <><path d="M4 19V9M10 19V5M16 19v-7M22 19H2" /><path d="m16 12 3-3 3 3" /></>,
    share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.6 6.8-4.2M8.6 13.4l6.8 4.2" /></>,
    brand: <><path d="M12 3 3 8l9 5 9-5-9-5Z" /><path d="m3 16 9 5 9-5M3 12l9 5 9-5" /></>,
    layers: <><rect x="4" y="4" width="16" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m16.5 16.5 4.5 4.5" /></>,
    cap: <><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v4c3 3 9 3 12 0v-4" /></>,
    support: <><path d="M4 14a8 8 0 0 1 16 0" /><path d="M18 19c2 0 3-1 3-3v-2h-4v5h1ZM6 19c-2 0-3-1-3-3v-2h4v5H6ZM12 19h3" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5h8v2M3 12h18" /></>,
    lab: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3" /><path d="M8 15h8" /></>,
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="icon">
      {paths[name]}
    </svg>
  );
}

function Logo({ compact = false }) {
  return (
    <span className={compact ? "logo compact-logo" : "logo"}>
      <img src={logo} alt="Inovent logo" />
    </span>
  );
}

function useHashPage() {
  const getPage = () => {
    const hash = window.location.hash.replace("#/", "").replace("#", "");
    return pages.some((page) => page.key === hash) ? hash : "home";
  };

  const [page, setPage] = useState(getPage);

  useEffect(() => {
    const update = () => {
      setPage(getPage());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return page;
}

function Header({ activePage }) {
  return (
    <header className="nav">
      <a className="brand" href="#/home" aria-label="Inovent home">
        <Logo compact />
        <span>
          <strong>Inovent</strong>
          <small>Innovate • Build • Grow</small>
        </span>
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        {pages.map((page) => (
          <a className={activePage === page.key ? "active" : ""} href={`#/${page.key}`} key={page.key}>
            {page.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="tel:+8801571100967">Call Now</a>
    </header>
  );
}

function PageHero({ eyebrow, title, text, action, children }) {
  return (
    <section className="page-hero">
      <div className="hero-grid" />
      <div className="page-hero-inner">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="hero-text">{text}</p>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

function HomePage() {
  const featuredServices = useMemo(() => services.slice(0, 4), []);

  return (
    <>
      <PageHero
        eyebrow="Technology • Innovation • Growth"
        title="Build your digital future with Inovent."
        text="Inovent helps businesses, startups, entrepreneurs, students, institutions, and organizations create digital products, professional brands, and growth systems."
        action={
          <div className="hero-actions">
            <a className="button primary" href="#/contact">Start a Project</a>
            <a className="button secondary" href="#/services">Explore Services</a>
          </div>
        }
      >
        <div className="hero-visual" aria-label="Inovent services preview">
          <div className="visual-logo">
            <Logo />
            <div>
              <strong>INOVENT</strong>
              <span>Innovation + Venture</span>
            </div>
          </div>
          <div className="visual-services">
            {featuredServices.map((service) => (
              <div className="mini-service" key={service.title}>
                <Icon name={service.icon} />
                <strong>{service.title.split(" & ")[0]}</strong>
              </div>
            ))}
          </div>
          <div className="project-strip">
            <strong>Final Year Project Development</strong>
            <span>Complete Guidance • Expert Support • Full Development</span>
          </div>
        </div>
      </PageHero>
      <StatsBand />
      <ServicePreview />
      <AboutPreview />
      <ProcessSection />
      <CtaBand />
    </>
  );
}

function StatsBand() {
  return (
    <section className="stats-band" aria-label="Inovent highlights">
      <div>
        <strong>Engineer-Led</strong>
        <span>BSc engineering team</span>
      </div>
      <div>
        <strong>Full-Service</strong>
        <span>Design, development, marketing</span>
      </div>
      <div>
        <strong>Growth-Focused</strong>
        <span>Built for real business goals</span>
      </div>
      <div>
        <strong>Student Support</strong>
        <span>Final year project development</span>
      </div>
    </section>
  );
}

function ServicePreview() {
  return (
    <section className="section">
      <div className="section-heading">
        <p className="eyebrow">What We Do</p>
        <h2>Services for companies, campuses, and creators.</h2>
        <p>
          From brand identity to production-ready software, Inovent brings strategy, creative
          execution, and engineering discipline into one practical technology partner.
        </p>
      </div>
      <div className="service-grid">
        {services.slice(0, 6).map((service) => (
          <ServiceCard service={service} key={service.title} />
        ))}
      </div>
      <div className="section-action">
        <a className="button secondary" href="#/services">View All Services</a>
      </div>
    </section>
  );
}

function ServiceCard({ service, detailed = false }) {
  return (
    <article className={detailed ? "service-card detailed-card" : "service-card"}>
      <Icon name={service.icon} />
      <h3>{service.title}</h3>
      <p>{service.text}</p>
      {detailed && (
        <ul>
          {service.deliverables.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

function AboutPreview() {
  return (
    <section className="split-section">
      <div className="split-copy">
        <p className="eyebrow">About Inovent</p>
        <h2>Innovation plus venture, shaped into practical digital solutions.</h2>
        <p>
          Inovent is a technology-driven company focused on innovation, digital transformation,
          and business growth. We work with startups, SMEs, entrepreneurs, organizations,
          educational institutions, and university students.
        </p>
        <div className="check-list">
          <span>Professional but friendly communication</span>
          <span>Modern technology and creative execution</span>
          <span>Clear delivery process with ongoing support</span>
        </div>
      </div>
      <div className="target-panel">
        <Logo />
        <h3>Who We Help</h3>
        <div className="audience-list">
          {audiences.map((audience) => (
            <span key={audience}>{audience}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="section-heading compact">
        <p className="eyebrow">How We Work</p>
        <h2>Clear process. Modern delivery. Practical growth.</h2>
      </div>
      <div className="process-grid">
        {process.map(([number, title, text]) => (
          <article className="process-card" key={title}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Complete digital services from idea to launch."
        text="Inovent gives you one coordinated team for websites, apps, software, branding, marketing, SEO, consulting, academic projects, and R&D support."
        action={<a className="button primary" href="#/contact">Request Service</a>}
      >
        <div className="info-panel">
          <h3>Service Strength</h3>
          <p>Strategy, design, development, deployment, marketing, and maintenance under one technology-focused team.</p>
        </div>
      </PageHero>
      <section className="section">
        <div className="service-grid wide">
          {services.map((service) => (
            <ServiceCard service={service} detailed key={service.title} />
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company Profile"
        title="A modern technology venture for builders and growing businesses."
        text="Inovent stands for Innovation + Venture. We combine engineering, creativity, marketing, and business thinking to help clients build digital presence and achieve measurable goals."
        action={<a className="button primary" href="#/team">Meet The Team</a>}
      >
        <div className="brand-panel">
          <Logo />
          <strong>Innovate • Build • Grow</strong>
          <p>Professional, innovative, modern, trustworthy, creative, and technology-focused.</p>
        </div>
      </PageHero>
      <section className="content-grid section">
        <article className="content-card">
          <h2>Mission</h2>
          <p>
            To help businesses, startups, students, and organizations transform ideas into
            strong digital products, meaningful brands, and practical growth systems.
          </p>
        </article>
        <article className="content-card">
          <h2>Vision</h2>
          <p>
            To become a trusted technology partner for digital transformation, innovation,
            academic project development, and business growth in Bangladesh and beyond.
          </p>
        </article>
        <article className="content-card">
          <h2>Values</h2>
          <p>
            We value clarity, honest guidance, modern engineering, creative quality,
            responsive support, and long-term client relationships.
          </p>
        </article>
      </section>
      <section className="split-section">
        <div className="split-copy">
          <p className="eyebrow">Brand Personality</p>
          <h2>Professional enough for business, friendly enough for collaboration.</h2>
          <p>
            Our communication is clear, persuasive, business-oriented, and modern. That makes
            Inovent suitable for LinkedIn, Facebook, websites, proposals, presentations, and
            marketing materials.
          </p>
        </div>
        <div className="target-panel">
          <h3>Target Audience</h3>
          <div className="audience-list">
            {audiences.map((audience) => (
              <span key={audience}>{audience}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects & Solutions"
        title="Business projects, academic systems, and growth campaigns."
        text="We support both commercial and academic work, from startup websites and software systems to university final year projects and research prototypes."
        action={<a className="button primary" href="#/contact">Discuss Your Project</a>}
      >
        <div className="info-panel">
          <h3>Final Year Project Development</h3>
          <p>Complete guidance, expert support, full development, documentation, deployment, and presentation preparation.</p>
        </div>
      </PageHero>
      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Solution Examples</p>
          <h2>Built for real use, not just good looks.</h2>
        </div>
        <div className="case-grid">
          {caseStudies.map((item) => (
            <article className="case-card" key={item.title}>
              <span>{item.category}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section project-support">
        <div className="section-heading">
          <p className="eyebrow">Academic Support</p>
          <h2>Final year project areas we can support.</h2>
        </div>
        <div className="audience-list large">
          {["Web applications", "Mobile apps", "AI prototypes", "IoT dashboards", "Management systems", "Ecommerce systems", "Research demos", "Database projects", "Admin panels", "Presentation decks"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
    </>
  );
}

function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Engineer-led team for design, development, and growth."
        text="Inovent team members are engineers and BSc engineers, combining technical execution with business understanding, creativity, and client-focused delivery."
        action={<a className="button primary" href="#/contact">Work With Our Team</a>}
      >
        <div className="team-summary">
          <Logo />
          <h3>BSc Engineering Team</h3>
          <p>Frontend, backend, mobile, branding, marketing, SEO, consulting, and project support.</p>
        </div>
      </PageHero>
      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Team Information</p>
          <h2>Specialized members working together as one delivery team.</h2>
          <p>
            Personal names and photos can be added anytime. This structure already presents the
            team professionally for clients, students, and business partners.
          </p>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="avatar"><Logo compact /></div>
              <h3>{member.name}</h3>
              <strong>{member.role}</strong>
              <span>{member.degree}</span>
              <p>{member.bio}</p>
              <div className="skill-list">
                {member.skills.map((skill) => (
                  <small key={skill}>{skill}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [status, setStatus] = useState("");

  const updateField = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setStatus("Sending...");

    try {
      const reply = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await reply.json();
      setStatus(data.message || "Message received.");
      if (reply.ok) {
        setForm({ name: "", email: "", service: "", message: "" });
      }
    } catch {
      setStatus("Message could not be sent right now. Please contact Inovent by phone, WhatsApp, or email.");
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact Inovent"
        title="Tell us what you want to build."
        text="Need a website, app, digital marketing plan, brand identity, software system, or final year project? Share your idea and our team will respond with a clear next step."
      >
        <div className="contact-cards hero-contact">
          <a href="tel:+8801571100967">
            <span>WhatsApp & Phone</span>
            <strong>01571100967</strong>
          </a>
          <a href="mailto:inovent.it@gmail.com">
            <span>Email</span>
            <strong>inovent.it@gmail.com</strong>
          </a>
        </div>
      </PageHero>
      <section className="contact-section">
        <div className="contact-copy">
          <p className="eyebrow">Start The Conversation</p>
          <h2>Send your requirement.</h2>
          <p>
            Add your service need, budget idea, deadline, or project topic. For academic work,
            include department, semester, project type, and submission timeline.
          </p>
          <div className="check-list">
            <span>Business and startup inquiries</span>
            <span>University final year project support</span>
            <span>Branding, marketing, SEO, and maintenance</span>
          </div>
        </div>

        <form className="contact-form" onSubmit={submitForm}>
          <label>
            Name
            <input name="name" value={form.name} onChange={updateField} placeholder="Your name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={updateField} placeholder="you@example.com" required />
          </label>
          <label>
            Service
            <select name="service" value={form.service} onChange={updateField}>
              <option value="">Select a service</option>
              {services.map((service) => (
                <option value={service.title} key={service.title}>{service.title}</option>
              ))}
            </select>
          </label>
          <label>
            Message
            <textarea name="message" value={form.message} onChange={updateField} placeholder="Briefly describe your project" required />
          </label>
          <button className="button primary" type="submit">Send Message</button>
          {status && <p className="form-status">{status}</p>}
        </form>
      </section>
    </>
  );
}

function CtaBand() {
  return (
    <section className="cta-band">
      <div>
        <p className="eyebrow">Ready To Grow?</p>
        <h2>Let Inovent build the digital system your idea deserves.</h2>
      </div>
      <a className="button primary" href="#/contact">Contact Us Today</a>
    </section>
  );
}

function App() {
  const activePage = useHashPage();
  const pageMap = {
    home: <HomePage />,
    services: <ServicesPage />,
    about: <AboutPage />,
    projects: <ProjectsPage />,
    team: <TeamPage />,
    contact: <ContactPage />,
  };

  return (
    <div className="site-shell">
      <Header activePage={activePage} />
      <main>{pageMap[activePage]}</main>
      <footer className="footer">
        <div>
          <Logo compact />
          <span>
            <strong>Inovent</strong>
            <small>Innovation + Venture</small>
          </span>
        </div>
        <p>Innovate • Build • Grow</p>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
