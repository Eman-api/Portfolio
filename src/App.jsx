import React, { useEffect, useState, useCallback } from "react";

/**
 * Resume Portfolio — Optimized Single-file React
 * Improvements: Accessibility, Performance, UX, SEO
 */

// ---------- Utilities
const classNames = (...xs) => xs.filter(Boolean).join(" ");

const Container = ({ children, className = "" }) => (
  <div className={classNames("mx-auto max-w-6xl px-4 sm:px-6 lg:px-8", className)}>
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-8">
    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
    {subtitle && <p className="mt-2 text-sm sm:text-base text-gray-600">{subtitle}</p>}
  </div>
);

// ---------- Data
const PROFILE = {
  name: "Enmanuel Matos Reyes",
  title: "Mechatronics Engineer • Developer • Builder",
  blurb: "Inventive, purpose‑driven engineer blending mechanics, software, and AI to build useful systems.",
  location: "Rockland County, NY",
  email: "enmanuel.m.r.1216@gmail.com",
  github: "https://github.com/Eman-api",
  linkedin: "https://www.linkedin.com/in/enmanuel-matos-reyes-6700062aa/",
  resumeUrl: "/Portfolio/resume.pdf",
  phone: "(646)-387-3270",
  education: "Rochester Institute of Technology (RIT) - B.S. Mechatronics Engineering Technology, 2027 (coursework completed Dec 2026) - GPA 3.17",
};

const SKILLS = {
  "Robotics & Automation": [
    "RobotStudio",
    "Studio 5000",
    "PLC Programming (Allen-Bradley/Siemens)",
    "Autonomous Mobile Robotics",
    "Pneumatic & Hydraulic Systems",
    "Sensor Integration",
    "PID & Motion Control"
  ],
  "Embedded Systems": [
    "Arduino",
    "Raspberry Pi",
    "Code Composer Studio",
    "Embedded C/C++",
    "Data Acquisition"
  ],
  "AI & Data": [
    "Python (ML/Automation)",
    "LangGraph",
    "OpenCV",
    "MATLAB",
    "Excel Automation"
  ],
  "Design & Simulation": [
    "SolidWorks",
    "Autodesk Inventor",
    "AutoCAD",
    "Simulink",
    "RocketPy",
    "OpenRocket"
  ],
  "Programming": [
    "C/C++",
    "Python",
    "Java",
    "MATLAB",
    "SQL",
    "ABB RAPID"
  ],
  "Project Tools": [
    "Git/GitHub",
    "System Integration",
    "Technical Documentation",
    "Agile Collaboration"
  ]
};

const PROJECTS = [
  {
    title: "Armadillo — Motorized Wheelchair Canopy (Senior Design)",
    description: "Team leader and sole electrical engineer on a 4-person capstone that built, delivered and installed a working deployable canopy for Mary Cariola Center (25 lb, $500 limits). Sized dual 12V 1000 N linear actuators (1.87× margin over the 535 N load), designed the ESP32 + dual BTS7960 H-bridge schematic with current sensing and rain/UV sensing, and wrote a state machine with overcurrent protection, a 10 s motion watchdog and manual override. Power budget projects 4.6–6.9 days per charge.",
    stack: ["ESP32", "BTS7960", "Linear Actuators", "Power Budgeting", "ASA 3D Printing"],
    github: null,
    demo: null,
  },
  {
    title: "RocketPy Simulation & Launch Analysis Tool",
    description: "Python-based RocketPy simulation app for rocket trajectory and aerodynamic modeling. Automated input parameters and post-processing, cutting simulation setup time by 60%.",
    stack: ["Python", "MATLAB", "RocketPy", "OpenRocket"],
    github: null,
    demo: null,
  },
  {
    title: "ABB Robot Pick-and-Place Automation",
    description: "Programmed ABB IRB robotic arm using RAPID language for automated pick-and-place operations. Optimized motion paths to reduce cycle time by 25%.",
    stack: ["ABB RAPID", "RobotStudio", "PLC", "Sensors"],
    github: null,
    demo: null,
    media: {
      video: "/Portfolio/ABB%20Robotics%20Projects/Procedure_Sequence_Matos.mp4",
      diagram: "/Portfolio/ABB%20Robotics%20Projects/Station%20Logic_Matos.png",
      report: "/Portfolio/ABB%20Robotics%20Projects/RMET_585%20Final%20Project%20Report%20(1).pdf",
      simulation: "/Portfolio/ABB%20Robotics%20Projects/FInalProject_Matos.rspag",
    },
  },
  {
    title: "Allen-Bradley PLC Control System",
    description: "Designed and programmed an Allen-Bradley PLC for fully automated multi-cylinder process using proximity sensors and solenoid valves with safety interlocks.",
    stack: ["RSLogix 5000", "Ladder Logic", "Automation Studio"],
    github: null,
    demo: null,
  },
  {
    title: "Pneumatic Logic Lab System",
    description: "Constructed AND/OR valve-controlled pneumatic circuits for dual-operator actuation. Optimized cylinder speed using flow regulators and quick exhaust valves.",
    stack: ["Automation Studio", "Pneumatics", "Control Logic"],
    github: null,
    demo: null,
  },
];

const PROFESSIONAL_EXPERIENCE = [
  {
    org: "Dematic",
    role: "Electrical Controls Engineering Intern",
    time: "Jan 2026 — Aug 2026",
    location: "Rochester, NY",
    bullets: [
      "Wrote and deployed safety and fault-tracking code monitoring 100+ VFDs at a customer site, exposing a module communication fault that the team then corrected.",
      "Wired 2 VFDs, including an Allen-Bradley PowerFlex 755T, to the motors and control cabinet of a high-torque vertical lift; checked drive specs with the project engineer and helped install a 4,000 lb motor.",
      "Traced 5–10-year-old controls code for a remote customer to isolate the source of T-car drift in a single lane, then presented corrective options to the customer.",
      "Traveled with the field team to 3 customer sites, each visit closing with a 100% customer satisfaction review.",
    ],
    stack: ["Studio 5000", "Allen-Bradley PLC", "PowerFlex VFDs", "Ladder Logic", "System Commissioning"],
  },
  {
    org: "North River Shipyard",
    role: "Marine Mechanic (Co-op)",
    time: "Summer 2025",
    location: "Rockland County, NY",
    bullets: [
      "Removed the John Deere diesel engine and transmission from a customer vessel for its conversion to electric propulsion, disconnecting and hoisting each unit out separately.",
      "Troubleshot a boom lift with no power at its platform or base controls alongside a senior engineer; traced the fault to an incorrectly sized retrofit fuse that had disrupted the E-stop circuit, and restored operation.",
      "Pulled 2 marine engines with transmissions, plus propeller shafts, as part of the yard crew; inspected motors, transmissions and electronics and changed oil on yard machinery.",
    ],
  },
];

const INVOLVEMENT = [
  {
    org: "RIT Launch IREC (Rocketry Club)",
    role: "Simulation & Analysis Lead",
    time: "Sep 2025 — Present",
    bullets: [
      "Developed Python-based RocketPy simulation tools for trajectory and aerodynamic modeling.",
      "Validated results through OpenRocket comparisons, improving flight accuracy predictions.",
    ],
  },
  {
    org: "Society of Hispanic Professional Engineers (SHPE)",
    role: "Active Member",
    time: "2023 — Present",
    bullets: [
      "Engaged in professional development workshops and networking events.",
      "Contributed to community outreach and STEM education initiatives.",
    ],
  },
  {
    org: "CET Student Activity Board (CETSAB)",
    role: "Member / Event Coordinator",
    time: "2024 — Present",
    bullets: [
      "Organized campus events and managed logistics for engineering student activities.",
      "Collaborated with faculty and student organizations to enhance campus engagement.",
    ],
  },
];

// ---------- Navbar
const Navbar = ({ route, setRoute }) => {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#experience", label: "Experience" },
    { href: "#involvement", label: "Involvement" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  const closeMenu = useCallback(() => setOpen(false), []);

  const handleFeaturesClick = useCallback((e) => {
    e.preventDefault();
    window.location.hash = "/features";
    setRoute("/features");
    closeMenu();
  }, [setRoute, closeMenu]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <Container className="flex h-16 items-center justify-between">
        <a href="#home" className="font-bold tracking-tight text-lg hover:opacity-80 transition-opacity">
          {PROFILE.name}
        </a>

        <nav className="hidden md:flex gap-6 text-sm items-center" aria-label="Main navigation">
          {navItems.map((n) => (
            <a key={n.href} href={n.href} className="hover:opacity-80 transition-opacity">
              {n.label}
            </a>
          ))}
          <a
            href="#/features"
            onClick={handleFeaturesClick}
            className={classNames(
              "px-3 py-1 rounded-full border transition-colors",
              route === "/features" ? "bg-black text-white" : "hover:bg-gray-50"
            )}
          >
            Features
          </a>
          <a
            href={PROFILE.github}
            className="px-3 py-1 rounded-full border hover:bg-black hover:text-white transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        </nav>

        <button
          className="md:hidden inline-flex items-center justify-center rounded p-2 border hover:bg-gray-50 transition-colors"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>
      </Container>

      {open && (
        <div className="md:hidden border-t bg-white" role="navigation" aria-label="Mobile navigation">
          <Container className="py-3 flex flex-col gap-3">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={closeMenu} className="hover:opacity-80 transition-opacity">
                {n.label}
              </a>
            ))}
            <a href="#/features" onClick={handleFeaturesClick}>
              Features
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
              GitHub
            </a>
          </Container>
        </div>
      )}
    </header>
  );
};

// ---------- Sections
const Hero = () => (
  <section id="home" aria-label="Hero section">
    <Container className="py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {PROFILE.title}
          </h1>
          <p className="mt-4 text-gray-600 max-w-prose">{PROFILE.blurb}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg border px-4 py-2 hover:bg-black hover:text-white transition-colors"
            >
              View GitHub
            </a>
            <a
              href={PROFILE.resumeUrl}
              className="inline-flex items-center justify-center rounded-lg border px-4 py-2 hover:bg-black hover:text-white transition-colors"
              download
            >
              Download Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-lg border px-4 py-2 hover:bg-black hover:text-white transition-colors"
            >
              View Projects
            </a>
          </div>
        </div>
        <div className="md:justify-self-end">
          
          <div className="aspect-square w-full max-w-sm rounded-2xl border p-6 overflow-hidden">
  <img 
    src="/Portfolio/headshot.png"
    alt="Enmanuel Matos"
    className="h-full w-full rounded-xl object-cover"
  />
</div>

        </div>
      </div>
    </Container>
  </section>
);

const About = () => (
  <section id="about" aria-labelledby="about-title">
    <Container className="py-16">
      <SectionTitle
        title="About"
        subtitle={`Based in ${PROFILE.location}. Seeking full-time engineering roles starting spring 2027.`}
      />
      <div className="prose max-w-none text-gray-700 space-y-4">
        <p>
          I'm {PROFILE.name}, a Mechatronics Engineering Technology student at RIT (coursework completed December 2026) with a passion
          for building systems that sit at the crossroads of hardware, software, and real-world impact.
          From programming robotic arms and PLC control systems to developing rocket flight simulation
          tools, I thrive on tackling problems that require thinking across disciplines.
        </p>
        <p>
          My goal is to become an engineer who bridges the gap between mechanical design and intelligent
          software — creating autonomous systems that are not just functional, but adaptive and purposeful.
          That pull has sharpened into a focus on industrial automation and renewable energy. The machines
          that move the world's goods and the systems that power them are both being rebuilt right now, and
          I want to work where those two problems meet.
        </p>
        <p>
          Looking ahead, I want to put automation to work on sustainability — designing manufacturing lines
          that waste less, integrating controls for solar, wind, and energy storage systems, and engineering
          hardware built to last rather than to be replaced. A robust, green world isn't a trade-off against
          good engineering; it's what good engineering produces. I'm seeking full-time engineering roles
          starting spring 2027, on teams where I can grow alongside engineers who challenge the status quo.
        </p>
      </div>
    </Container>
  </section>
);

const ProjectCard = ({ p }) => (
  <article className="rounded-2xl border overflow-hidden hover:shadow-md transition-shadow">
    {p.media?.video && (
      <video
        className="w-full"
        controls
        preload="none"
        poster={p.media.diagram || undefined}
        aria-label={`Demo video for ${p.title}`}
      >
        <source src={p.media.video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    )}
    <div className="p-5">
      <h3 className="font-semibold text-lg">{p.title}</h3>
      <p className="mt-2 text-sm text-gray-700">{p.description}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="list" aria-label="Technologies used">
        {p.stack.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full border bg-gray-50">
            {t}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        {p.github && (
          <a
            href={p.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline hover:opacity-80 transition-opacity"
          >
            GitHub
          </a>
        )}
        {p.media?.report && (
          <a
            href={p.media.report}
            download
            className="text-sm underline hover:opacity-80 transition-opacity"
          >
            Report (PDF)
          </a>
        )}
        {p.media?.simulation && (
          <a
            href={p.media.simulation}
            download
            className="text-sm underline hover:opacity-80 transition-opacity"
          >
            RobotStudio Files
          </a>
        )}
        {p.demo && (
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm underline hover:opacity-80 transition-opacity"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  </article>
);

const Projects = () => (
  <section id="projects" aria-labelledby="projects-title">
    <Container className="py-16">
      <SectionTitle title="Projects" subtitle="A few things I'm proud of." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </div>
    </Container>
  </section>
);

const ExperienceCard = ({ e }) => (
  <article className="rounded-2xl border p-5">
    <div className="flex items-center justify-between gap-4 flex-wrap">
      <div>
        <h3 className="font-semibold">{e.role}</h3>
        <p className="text-sm text-gray-600">
          {e.org}
          {e.location && <span className="text-gray-500"> • {e.location}</span>}
        </p>
      </div>
      <time className="text-sm text-gray-500">{e.time}</time>
    </div>
    <ul className="mt-3 list-disc pl-5 text-sm text-gray-700 space-y-1">
      {e.bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
    {e.stack && (
      <div className="mt-4 flex flex-wrap gap-2" role="list" aria-label="Tools and technologies used">
        {e.stack.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-full border bg-gray-50">
            {t}
          </span>
        ))}
      </div>
    )}
  </article>
);

const Experience = () => (
  <section id="experience" aria-labelledby="experience-title">
    <Container className="py-16">
      <SectionTitle title="Professional Experience" subtitle="Internships and industry work." />
      <div className="space-y-6">
        {PROFESSIONAL_EXPERIENCE.map((e) => (
          <ExperienceCard key={e.org} e={e} />
        ))}
      </div>
    </Container>
  </section>
);

const Involvement = () => (
  <section id="involvement" aria-labelledby="involvement-title">
    <Container className="py-16">
      <SectionTitle title="Leadership & Involvement" subtitle="Clubs, teams, and campus organizations." />
      <div className="space-y-6">
        {INVOLVEMENT.map((e) => (
          <ExperienceCard key={e.org} e={e} />
        ))}
      </div>
    </Container>
  </section>
);

const Skills = () => (
  <section id="skills" aria-labelledby="skills-title">
    <Container className="py-16">
      <SectionTitle title="Skills" subtitle="A condensed snapshot." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(SKILLS).map(([group, items]) => (
          <div key={group} className="rounded-2xl border p-5">
            <h3 className="font-semibold">{group}</h3>
            <ul className="mt-3 space-y-1 text-sm text-gray-700">
              {items.map((it) => (
                <li key={it}>• {it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Container>
  </section>
);

const Contact = () => {
  const [status, setStatus] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\nReply to: ${formData.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email client...");
    setTimeout(() => setStatus(""), 3000);
  }, [formData]);

  return (
    <section id="contact" aria-labelledby="contact-title">
      <Container className="py-16">
        <SectionTitle title="Contact" subtitle="Let's build something." />
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl border p-6">
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="text-sm font-medium block mb-1">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-medium block mb-1">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="text-sm font-medium block mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1 w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-black focus:border-transparent outline-none transition resize-vertical"
                  placeholder="Tell me about your project or idea..."
                />
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="rounded-lg border px-4 py-2 hover:bg-black hover:text-white transition-colors font-medium"
              >
                Send Message
              </button>
              {status && (
                <p className="text-sm text-green-600" role="status" aria-live="polite">
                  {status}
                </p>
              )}
            </div>
          </div>
          <div className="rounded-2xl border p-6 text-sm text-gray-700">
            <p>
              Prefer email? Reach me at{" "}
              <a className="underline hover:opacity-80 transition-opacity" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              .
            </p>
            <p className="mt-2">
              Also on{" "}
              <a
                className="underline hover:opacity-80 transition-opacity"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>{" "}
              and{" "}
              <a
                className="underline hover:opacity-80 transition-opacity"
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

const Footer = () => (
  <footer className="border-t" role="contentinfo">
    <Container className="py-6 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
      <span>
        © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
      </span>
      <nav className="flex items-center gap-4" aria-label="Footer navigation">
        <a
          className="underline hover:opacity-80 transition-opacity"
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
        <a
          className="underline hover:opacity-80 transition-opacity"
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="underline hover:opacity-80 transition-opacity"
          href="#/features"
          onClick={(e) => {
            e.preventDefault();
            window.location.hash = "/features";
          }}
        >
          Features
        </a>
      </nav>
    </Container>
  </footer>
);

const FeaturesPage = () => (
  <main className="pt-16">
    <Container className="py-16">
      <SectionTitle title="Optional Features" subtitle="Ideas to expand as your portfolio grows." />
      <ul className="list-disc pl-6 space-y-2 text-gray-700 max-w-3xl">
        <li>Dark/Light theme toggle with system preference detection</li>
        <li>Blog with MDX for project write‑ups, lab notes, and retrospectives</li>
        <li>Auto‑fetch GitHub repos and pin featured ones via GitHub API</li>
        <li>Embed RocketPy visualizations and run preset simulations</li>
        <li>Case‑study pages for PLC projects with diagrams and videos</li>
        <li>Resume JSON → auto‑rendered resume page + downloadable PDF</li>
        <li>Contact form via EmailJS / Formspree (no backend required)</li>
        <li>Privacy‑friendly analytics (Plausible/Umami)</li>
        <li>Project filtering by technology/category</li>
        <li>Animated scroll indicators and progress bars</li>
      </ul>
    </Container>
  </main>
);

function useHashRoute() {
  const getRoute = () => window.location.hash.replace(/^#/, "") || "/";
  const [route, setRoute] = useState(getRoute());

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return [route, setRoute];
}

export default function PortfolioApp() {
  const [route, setRoute] = useHashRoute();
  const isFeatures = route === "/features";

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar route={route} setRoute={setRoute} />
      {isFeatures ? (
        <FeaturesPage />
      ) : (
        <main>
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Involvement />
          <Skills />
          <Contact />
        </main>
      )}
      <Footer />
    </div>
  );
}