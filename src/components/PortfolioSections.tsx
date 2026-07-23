import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Download,
  Send,
  ArrowRight,
  Award,
  BookOpen,
  Code,
  Calendar,
  Users,
  MapPin,
  FileText,
  FileCode2,
  Palette,
  Binary,
  Database,
  BrainCircuit,
  Layers,
  ChartBar,
  Globe,
  Server,
  GitBranch,
  Cpu,
  Sigma,
  FlaskConical,
  Infinity,
  Search,
  Workflow,
  Blocks,
  Cloud,
  Braces,
  Box,
  Network,
  Wrench,
  Table,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

/* ─── ScrollReveal wrapper ─── */
function Reveal({ children, className, delay = 0, direction = "up" }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const dirMap = {
    up: { y: 60, x: 0 },
    left: { x: -60, y: 0 },
    right: { x: 60, y: 0 },
  };
  const d = dirMap[direction];
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...d }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Staggered children ─── */
function Stagger({ children, className, delay = 0 }: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={{ visible: { transition: { staggerChildren: 0.08, delayChildren: delay } } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Section heading ─── */
function SectionHeading({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-12">
      <span className="text-primary text-sm font-mono font-semibold tracking-widest">{num}</span>
      <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">{title}</h2>
      <div className="flex-1 h-px bg-gradient-to-r from-primary/40 to-transparent" />
    </div>
  );
}

/* ─── Skill tag ─── */
function SkillTag({ label }: { label: string }) {
  return (
    <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium hover:bg-primary/10 hover:border-primary/40 transition-all duration-300 cursor-default">
      {label}
    </span>
  );
}

/* ─── Aurora Blobs ─── */
function AuroraBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div
        className="aurora-blob w-[500px] h-[500px] bg-violet-600/10"
        style={{ top: "10%", left: "5%", animation: "aurora 12s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob w-[400px] h-[400px] bg-indigo-600/10"
        style={{ bottom: "20%", right: "10%", animation: "aurora-slow 18s ease-in-out infinite" }}
      />
      <div
        className="aurora-blob w-[300px] h-[300px] bg-purple-600/8"
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", animation: "aurora 15s ease-in-out infinite 2s" }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   HEADER
   ═══════════════════════════════════════════════════════════════════ */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const links = [
    { label: "Home", href: "#home" },
    { label: "About Me", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ];

  /* Track active section on scroll */
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 150;
      for (const link of links) {
        const el = document.querySelector(link.href);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            if (activeSection !== link.href.slice(1)) setActiveSection(link.href.slice(1));
            break;
          }
        }
      }
    };
    let timeout: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      clearTimeout(timeout);
      timeout = setTimeout(handleScroll, 50);
    };
    window.addEventListener("scroll", onScroll);
    return () => {
      clearTimeout(timeout);
      window.removeEventListener("scroll", onScroll);
    };
  }, [activeSection, links]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold gradient-text glow-violet-text tracking-tight">
          RG Portfolio.
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeSection === link.href.slice(1)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 rounded-xl text-foreground/80 hover:text-foreground hover:bg-white/5 transition-all"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <motion.div
        initial={false}
        animate={menuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="md:hidden overflow-hidden"
      >
        <div className="px-4 pb-4 pt-2 space-y-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                activeSection === link.href.slice(1)
                  ? "text-primary bg-primary/10"
                  : "text-foreground/70 hover:text-foreground hover:bg-white/5"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════════════════════════ */
export function Hero() {
  const [imgError, setImgError] = useState(false);
  return (
    <section id="home" className="min-h-[100dvh] flex items-center relative overflow-hidden pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
          {/* Image first in DOM for mobile ordering (appears above text on small screens) */}
          <div className="flex-1 relative w-full md:max-w-lg md:order-2">
            <Reveal delay={0.1}>
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden glow-violet-lg">
                {imgError ? (
                  <div className="w-full h-full flex items-center justify-center bg-primary/20 text-primary text-3xl font-bold rounded-full">
                    RG
                  </div>
                ) : (
                  <img
                    src="https://storage.googleapis.com/dala-prod-public-storage/attachments/dc54611f-958a-4d5c-85b5-a1de77fd8eea/1784744099153_profile.jpg"
                    alt="Rufta Gaiem Weldegiorgis - Profile"
                    className="w-full h-full object-cover"
                    onError={() => setImgError(true)}
                  />
                )}
                <div className="absolute inset-0 rounded-full ring-1 ring-white/10" />
              </div>
            </Reveal>
          </div>

          {/* Text content second in DOM, but on desktop it appears left (order-1) */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left md:order-1">
            {/* Badge */}
            <Reveal delay={0.2}>
              <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium">
                Full-Stack Developer &amp; AI Enthusiast
              </span>
            </Reveal>

            {/* Headline */}
            <Reveal delay={0.25}>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                Rufta Gaiem{" "}
                <span className="gradient-text">Weldegiorgis</span>
              </h1>
            </Reveal>

            {/* Subtext */}
            <Reveal delay={0.3}>
              <p className="mt-4 text-lg text-foreground/70 leading-relaxed max-w-lg">
                Building the future of intelligent systems. Turning complex data into real-world solutions.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.35}>
              <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium transition-all duration-300 hover:bg-primary/90 glow-violet"
                >
                  View Work
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 text-primary font-medium transition-all duration-300 hover:bg-primary/10 hover:border-primary/60"
                >
                  Contact Me
                  <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </Reveal>

            {/* Social links */}
            <Reveal delay={0.4}>
              <div className="flex items-center justify-center md:justify-start gap-4 mt-10">
                <a href="https://github.com/rufta-g20" target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-white/10 text-foreground/60 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/rufta-gaiem-weldegiorgis-b36426329" target="_blank" rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-white/10 text-foreground/60 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:ruftagaim@gmail.com"
                  className="p-2.5 rounded-xl border border-white/10 text-foreground/60 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-300">
                  <Mail size={20} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <Reveal delay={0.8}>
          <div className="flex justify-center mt-10">
            <motion.a
              href="#about"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
              className="text-foreground/40 hover:text-primary transition-colors"
            >
              <ChevronDown size={28} />
            </motion.a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ABOUT ME
   ═══════════════════════════════════════════════════════════════════ */
export function About() {
  const milestones = [
    {
      icon: <Code size={18} />,
      title: "Origin",
      text: "Sparked by a 12th-grade group ICT project built from scratch, which revealed a love for coding.",
    },
    {
      icon: <BookOpen size={18} />,
      title: "Academic Pivot",
      text: "Entered the prestigious Mekelle Institute of Technology (MIT) as an Information Technology student. During a freshman 'Introduction to Engineering Professions' class, an instructor's lecture on the future of Computer Science and Engineering — comparing the early stages of AI to old, fat televisions transitioning to sleek touchscreens — inspired a deep curiosity to help build the frontier of intelligent systems.",
    },
    {
      icon: <Users size={18} />,
      title: "Mindset & Community",
      text: "Leveraged a strong competitive mathematics background to grasp complex algorithms easily. Active as an MIT Campus Representative for the MeWe network, driven by a personal mission to bridge the information gap for peers so they never miss life-changing digital opportunities.",
    },
    {
      icon: <MapPin size={18} />,
      title: "Empathy in Learning",
      text: "Experience tutoring primary school students reinforced a highly positive, structured, and consistent approach to mastering technical skills.",
    },
  ];

  const techCategories = [
    {
      label: "Languages",
      icon: <FileCode2 size={18} />,
      color: "from-violet-500/20 to-purple-500/10",
      items: ["HTML", "CSS", "JavaScript", "Python", "SQL"],
    },
    {
      label: "Data & Analytics",
      icon: <ChartBar size={18} />,
      color: "from-blue-500/20 to-cyan-500/10",
      items: ["pandas", "numpy", "matplotlib", "seaborn"],
    },
    {
      label: "Tools & Platforms",
      icon: <Wrench size={18} />,
      color: "from-emerald-500/20 to-teal-500/10",
      items: ["VS Code", "GitHub", "Git"],
    },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading num="01" title="About Me" />
        </Reveal>

        {/* Bio Milestones - Full Width */}
        <div className="max-w-4xl mx-auto">
          <Stagger>
            {milestones.map((m, i) => (
              <StaggerItem key={i}>
                <div className="glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-500 group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      {m.icon}
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1.5">{m.title}</h3>
                      <p className="text-foreground/60 text-sm leading-relaxed">{m.text}</p>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Core Tools & Technologies - Below Bio */}
        <Reveal delay={0.3}>
          <div className="mt-16">
            <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2 justify-center">
              <Code size={20} className="text-primary" />
              Core Tools &amp; Technologies
            </h3>
            <div className="grid sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {techCategories.map((cat, i) => (
                <motion.div
                  key={cat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.1 * i, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className={`glass rounded-2xl p-6 hover:border-primary/20 transition-all duration-500 group bg-gradient-to-br ${cat.color}`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      {cat.icon}
                    </div>
                    <h4 className="text-white font-semibold text-sm">{cat.label}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((s) => (
                      <SkillTag key={s} label={s} />
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   PROJECTS
   ═══════════════════════════════════════════════════════════════════ */
const featuredProjects = [
  {
    title: "Credit Risk Probability Model for Alternative Data",
    description:
      "A machine learning model leveraging alternative data to assess credit risk. Built with Python, scikit-learn, and deployed via FastAPI with Streamlit frontend.",
    tags: ["Python", "pandas", "scikit-learn", "FastAPI", "Streamlit", "MLflow", "SHAP", "pytest"],
    link: "https://github.com/rufta-g20/credit-risk-model",
  },
  {
    title: "Superstore Retail Analytics (EDA)",
    description:
      "Exploratory data analysis of a superstore retail dataset using Python, uncovering sales patterns, customer segments, and actionable business insights.",
    tags: ["Python", "pandas", "numpy", "matplotlib", "seaborn", "Jupyter"],
    link: "https://github.com/rufta-g20/infnova_retail_sales",
  },
  {
    title: "RG Responsive Calculator",
    description:
      "A fully responsive, interactive calculator built with vanilla HTML5, CSS3, and JavaScript. Clean UI and cross-browser compatible.",
    tags: ["HTML5", "CSS3", "Vanilla JavaScript"],
    link: "https://rufta-g20.github.io/CodeAlpha_Build-a-Calculator/",
  },
];

const otherProjects = [
  { title: "Financial Forecasting Platform", lang: "Python", repo: "https://github.com/rufta-g20/Ethiopia-fi-forecast" },
  { title: "News Sentiment & Market Analysis", lang: "Python", repo: "https://github.com/rufta-g20/week1-news-sentiment" },
  { title: "Cybersecurity & Fraud Detection Engine", lang: "Python", repo: "https://github.com/rufta-g20/fraud-detection" },
  { title: "RAG Complaint Chatbot Architecture", lang: "Python", repo: "https://github.com/rufta-g20/rag-complaint-chatbot" },
  { title: "Medical Data Warehouse Pipeline", lang: "Python", repo: "https://github.com/rufta-g20/medical-telegram-warehouse" },
  { title: "Financial Portfolio Optimization Model", lang: "Python", repo: "https://github.com/rufta-g20/portfolio-optimization" },
  { title: "Brent Crude Oil Price Analytics", lang: "Python", repo: "https://github.com/rufta-g20/brent-oil-analysis" },
  { title: "Solar Energy Challenge Optimization", lang: "Python", repo: "https://github.com/rufta-g20/solar-challenge-week0" },
  { title: "Bank Customer Review Analyzer", lang: "Python", repo: "https://github.com/rufta-g20/bank_review_analysis" },
  { title: "Insurance Data Optimization Model", lang: "Python", repo: "https://github.com/rufta-g20/10academy-week3-insurance" },
  { title: "Personal Portfolio Layout", lang: "HTML/CSS/JS", repo: "https://github.com/rufta-g20/CodeAlpha_Build-Your-Own-Portfolio-Site" },
  { title: "Interactive QR Code Card", lang: "HTML/CSS", repo: "https://github.com/rufta-g20/qr-code-frontend-mentor" },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading num="02" title="Projects" />
        </Reveal>

        {/* Featured projects */}
        <div className="space-y-6 mb-16">
          <Stagger>
            {featuredProjects.map((p, i) => (
              <StaggerItem key={i}>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block glass rounded-2xl p-6 sm:p-8 hover:border-primary/20 transition-all duration-500"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-primary transition-colors mb-3">
                        {p.title}
                      </h3>
                      <p className="text-foreground/60 text-sm leading-relaxed mb-4">
                        {p.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ExternalLink
                      size={20}
                      className="text-foreground/30 group-hover:text-primary transition-colors shrink-0 mt-1"
                    />
                  </div>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Other notable projects */}
        <Reveal delay={0.2}>
          <h3 className="text-xl font-bold text-white mb-6">Other Notable Projects</h3>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Stagger>
            {otherProjects.map((p, i) => (
              <StaggerItem key={i}>
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass rounded-2xl p-5 flex items-center justify-between hover:border-primary/20 transition-all duration-300"
                >
                  <div>
                    <h4 className="text-white font-medium text-sm group-hover:text-primary transition-colors">
                      {p.title}
                    </h4>
                    <span className="text-foreground/40 text-xs mt-1 block">{p.lang}</span>
                  </div>
                  <Github size={16} className="text-foreground/30 group-hover:text-primary transition-colors" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   ACHIEVEMENTS
   ═══════════════════════════════════════════════════════════════════ */
const achievements = [
  {
    category: "AI/ML Specializations",
    items: [
      "Kifiya AI/ML Specialization",
      "Foundations of AI Certificate",
      "Data Analytics & Visualization Using Python",
    ],
  },
  {
    category: "Elite Academic & National Standings",
    items: [
      "President's Excellence Award 2024 (presented by Getachew Reda Kahsay)",
      "Top Female Student Award - Tigray Bureau of Women's Affairs",
      "Winner's Circle - Second Ethiopian Math Olympiad",
      "Team Ethiopia - EAMO 2024",
      "Kallamino Special High School Diploma with Honors",
    ],
  },
  {
    category: "Global Engagement & Leadership",
    items: [
      "Post-War Recovery Presenter",
      "Global Reviewer for The Earth Foundation",
      "Mentorh3r Leadership Program",
      "Virtual Assistant Program",
    ],
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading num="03" title="Achievements" />
        </Reveal>

        <div className="space-y-8 mb-10">
          <Stagger>
            {achievements.map((group, gi) => (
              <StaggerItem key={gi}>
                <div className="glass rounded-2xl p-6 sm:p-8 hover:border-primary/20 transition-all duration-500">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Award size={18} className="text-primary" />
                    {group.category}
                  </h3>
                  <ul className="space-y-3">
                    {group.items.map((item, ii) => (
                      <li key={ii} className="flex items-start gap-3 text-foreground/60 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        {/* Download CV */}
        <Reveal delay={0.3}>
          <div className="flex justify-center">
            <a
              href="https://drive.google.com/file/d/1sAJYIwctfUZ0EAbqeS-v-M16i0prQzDs/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-primary/30 text-primary font-medium transition-all duration-300 hover:bg-primary/10 hover:border-primary/60 glow-violet"
            >
              <Download size={18} />
              Download Full Resume/CV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════════════════════════════ */
export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    reason: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!formData.name || !formData.email || !formData.reason || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("https://formspree.io/f/meeylqdl", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || `Server responded with ${res.status}`);
      }
      setSubmitted(true);
      toast.success("Message sent successfully! I will get back to you soon.");
      setFormData({ name: "", email: "", reason: "", message: "" });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      toast.error(message);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading num="04" title="Contact" />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side */}
          <Reveal direction="left">
            <div className="space-y-6">
              <h3 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                Let's Build Something{" "}
                <span className="gradient-text">Intelligent</span> Together
              </h3>
              <p className="text-foreground/60 leading-relaxed">
                Have a project, collaboration idea, or just want to connect? Drop me a message and I'll get back to you.
              </p>
              <div className="space-y-4 pt-4">
                <a
                  href="mailto:ruftagaim@gmail.com"
                  className="flex items-center gap-3 text-foreground/60 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Mail size={18} />
                  </div>
                  <span>ruftagaim@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/rufta-gaiem-weldegiorgis-b36426329"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground/60 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Linkedin size={18} />
                  </div>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/rufta-g20"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-foreground/60 hover:text-primary transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Github size={18} />
                  </div>
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right side - Form */}
          <Reveal direction="right">
            <div className="glass rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto">
                    <Send size={28} />
                  </div>
                  <h4 className="text-xl font-bold text-white">Message Sent!</h4>
                  <p className="text-foreground/60 text-sm">
                    Thank you for reaching out. I'll respond as soon as possible.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-primary text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground/70 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/70 mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/70 mb-1.5">Reason</label>
                    <select
                      name="reason"
                      value={formData.reason}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all appearance-none"
                    >
                      <option value="" disabled className="bg-[#0b0c1e]">Select a reason</option>
                      <option value="collaboration" className="bg-[#0b0c1e]">Collaboration</option>
                      <option value="hiring" className="bg-[#0b0c1e]">Hiring / Freelance</option>
                      <option value="inquiry" className="bg-[#0b0c1e]">General Inquiry</option>
                      <option value="message" className="bg-[#0b0c1e]">Message</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/70 mb-1.5">Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Your message..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium transition-all duration-300 hover:bg-primary/90 glow-violet disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {sending ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <>
                        <Send size={18} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════════ */
export function Footer() {
  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-foreground/30 text-sm">
          &copy; 2026 RG Portfolio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}