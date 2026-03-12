import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import {
  Braces,
  BrainCircuit,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  FileCode,
  Globe,
  GraduationCap,
  Mail,
  Menu,
  Phone,
  Terminal,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ── Intersection Observer hook ──────────────────────────────────────────────
function useIntersectionObserver(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: options is stable
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, ...options },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

// ── Section wrapper with reveal animation ──────────────────────────────────
function RevealSection({
  children,
  className = "",
  id,
}: { children: React.ReactNode; className?: string; id?: string }) {
  const { ref, isVisible } = useIntersectionObserver();
  return (
    <div
      id={id}
      ref={ref}
      className={`section-hidden ${isVisible ? "section-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

// ── Skill Bar ───────────────────────────────────────────────────────────────
interface SkillBarProps {
  name: string;
  percent: number;
  icon: React.ReactNode;
  color: string;
  index: number;
}

function SkillBar({ name, percent, icon, color, index }: SkillBarProps) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 });
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    if (isVisible && !animated) {
      const timer = setTimeout(() => setAnimated(true), index * 150);
      return () => clearTimeout(timer);
    }
  }, [isVisible, animated, index]);

  const markerIds = [
    "skills.item.1",
    "skills.item.2",
    "skills.item.3",
    "skills.item.4",
  ];

  return (
    <div
      ref={ref}
      data-ocid={markerIds[index] ?? `skills.item.${index + 1}`}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg" style={{ color }}>
            {icon}
          </span>
          <span className="font-sora font-semibold text-foreground">
            {name}
          </span>
        </div>
        <span className="text-sm font-outfit font-medium" style={{ color }}>
          {percent}%
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full skill-bar-fill"
          style={
            {
              "--target-width": `${percent}%`,
              width: animated ? `${percent}%` : "0%",
              background: `linear-gradient(90deg, ${color}, ${color}aa)`,
              boxShadow: `0 0 10px ${color}55`,
              transition: "width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
}

// ── Copy button ─────────────────────────────────────────────────────────────
function CopyButton({
  value,
  label,
  ocid,
}: { value: string; label: string; ocid: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success(`${label} copied!`, {
      duration: 2000,
      style: {
        background: "oklch(0.16 0.01 250)",
        border: "1px solid oklch(0.78 0.18 195 / 0.3)",
        color: "oklch(0.95 0.01 220)",
      },
    });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={handleCopy}
      className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-primary/10 transition-colors"
      aria-label={`Copy ${label}`}
    >
      {copied ? (
        <Check className="w-4 h-4" style={{ color: "oklch(0.78 0.18 195)" }} />
      ) : (
        <Copy className="w-4 h-4 text-muted-foreground hover:text-primary" />
      )}
    </button>
  );
}

// ── Main App ────────────────────────────────────────────────────────────────
export default function App() {
  const [navSolid, setNavSolid] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handler = () => setNavSolid(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Education", id: "education" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Contact", id: "contact" },
  ];

  const skills = [
    {
      name: "HTML",
      percent: 90,
      icon: <FileCode />,
      color: "oklch(0.75 0.18 38)",
    },
    {
      name: "Java",
      percent: 85,
      icon: <Braces />,
      color: "oklch(0.78 0.18 195)",
    },
    {
      name: "Python",
      percent: 80,
      icon: <Terminal />,
      color: "oklch(0.72 0.20 160)",
    },
    {
      name: "C++",
      percent: 75,
      icon: <Code2 />,
      color: "oklch(0.65 0.22 280)",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground noise-overlay relative">
      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* Toaster */}
      <Toaster position="bottom-right" />

      {/* ── Navbar ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navSolid
            ? "bg-background/95 backdrop-blur-md border-b border-border shadow-lg"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="font-sora font-bold text-lg gradient-text tracking-tight"
          >
            Selvendran
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link, i) => (
              <li key={link.id}>
                <button
                  type="button"
                  data-ocid={`nav.link.${i + 1}`}
                  onClick={() => scrollTo(link.id)}
                  className="px-4 py-2 text-sm font-outfit font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
            <ul className="max-w-6xl mx-auto px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <li key={link.id}>
                  <button
                    type="button"
                    data-ocid={`nav.link.${i + 1}`}
                    onClick={() => scrollTo(link.id)}
                    className="w-full text-left px-4 py-3 text-sm font-outfit font-medium text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-all duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      <main>
        {/* ── Hero Section ── */}
        <section
          id="hero"
          className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden"
        >
          {/* Animated blobs */}
          <div
            className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{
              background: "oklch(0.78 0.18 195)",
              top: "15%",
              left: "15%",
              animation: "blob-drift 12s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-80 h-80 rounded-full opacity-15 blur-3xl pointer-events-none"
            style={{
              background: "oklch(0.65 0.22 280)",
              bottom: "20%",
              right: "15%",
              animation: "blob-drift-2 15s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
            style={{
              background: "oklch(0.72 0.20 160)",
              top: "50%",
              right: "30%",
              animation: "blob-drift 18s ease-in-out infinite reverse",
            }}
          />

          {/* Decorative ring */}
          <div
            className="absolute w-[600px] h-[600px] rounded-full border border-primary/10 pointer-events-none"
            style={{ animation: "rotate-slow 30s linear infinite" }}
          />
          <div
            className="absolute w-[400px] h-[400px] rounded-full border border-secondary/10 pointer-events-none"
            style={{ animation: "rotate-slow 20s linear infinite reverse" }}
          />

          {/* Hero content */}
          <div
            className="relative z-10"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.8s ease, transform 0.8s ease",
            }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-outfit font-medium mb-8 uppercase tracking-widest"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s",
              }}
            >
              <Cpu className="w-3.5 h-3.5" />
              B.Sc. IT Graduate · 2025
            </div>

            <h1
              className="font-sora font-bold tracking-tight mb-4"
              style={{
                fontSize: "clamp(3rem, 10vw, 7rem)",
                lineHeight: 1.05,
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.9s ease 0.2s, transform 0.9s ease 0.2s",
              }}
            >
              <span className="gradient-text">Selvendran</span>
            </h1>

            <p
              className="font-outfit text-muted-foreground text-xl md:text-2xl mb-12 max-w-xl mx-auto"
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.9s ease 0.4s, transform 0.9s ease 0.4s",
              }}
            >
              <span className="text-foreground font-medium">Developer</span>{" "}
              &amp;{" "}
              <span style={{ color: "oklch(0.65 0.22 280)" }}>
                AI/ML Enthusiast
              </span>
            </p>

            <div
              className="flex flex-wrap items-center justify-center gap-3 mb-16"
              style={{
                opacity: heroVisible ? 1 : 0,
                transition: "opacity 0.9s ease 0.6s",
              }}
            >
              {["Java", "Python", "C++", "HTML"].map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-xs font-outfit font-medium rounded-full border border-primary/30 text-primary bg-primary/10"
                >
                  {skill}
                </span>
              ))}
            </div>

            <button
              type="button"
              data-ocid="hero.primary_button"
              onClick={() => scrollTo("about")}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group mx-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md p-2"
              aria-label="Scroll to About"
            >
              <span className="text-xs font-outfit uppercase tracking-widest">
                Explore
              </span>
              <ChevronDown
                className="w-5 h-5 group-hover:translate-y-1 transition-transform"
                style={{ animation: "float 2s ease-in-out infinite" }}
              />
            </button>
          </div>
        </section>

        {/* ── About Section ── */}
        <RevealSection id="about" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.78 0.18 195)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                About Me
              </h2>
            </div>

            <div className="grid md:grid-cols-5 gap-12 items-center">
              {/* Profile photo */}
              <div className="md:col-span-2 flex justify-center">
                <div
                  className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden"
                  style={{
                    border: "1px solid oklch(0.78 0.18 195 / 0.3)",
                    boxShadow: "0 0 40px oklch(0.78 0.18 195 / 0.15)",
                  }}
                >
                  <img
                    src="/assets/uploads/file_00000000bf647208a3423bad641502e2-1.png"
                    alt="Selvendran"
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>

              {/* Text */}
              <div className="md:col-span-3 space-y-5">
                <p className="font-outfit text-muted-foreground leading-relaxed text-base md:text-lg">
                  Passionate developer from{" "}
                  <span className="text-foreground font-medium">
                    Coimbatore
                  </span>{" "}
                  with a strong foundation in programming and a keen interest in{" "}
                  <span
                    style={{ color: "oklch(0.65 0.22 280)" }}
                    className="font-medium"
                  >
                    AI/ML applications
                  </span>
                  .
                </p>
                <p className="font-outfit text-muted-foreground leading-relaxed text-base md:text-lg">
                  Graduated in{" "}
                  <span className="text-foreground font-medium">2025</span> from
                  Sankara College of Science and Commerce with a focus on
                  technology solutions. My final year project explored the
                  challenging intersection of NLP and machine learning to tackle
                  real-world misinformation.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  {[
                    {
                      icon: <Globe className="w-4 h-4" />,
                      label: "Coimbatore, India",
                    },
                    {
                      icon: <GraduationCap className="w-4 h-4" />,
                      label: "B.Sc. IT, 2025",
                    },
                    {
                      icon: <BrainCircuit className="w-4 h-4" />,
                      label: "AI/ML Enthusiast",
                    },
                  ].map(({ icon, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-outfit"
                      style={{
                        background: "oklch(0.78 0.18 195 / 0.08)",
                        border: "1px solid oklch(0.78 0.18 195 / 0.2)",
                        color: "oklch(0.78 0.18 195)",
                      }}
                    >
                      {icon}
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* ── Education Section ── */}
        <RevealSection id="education" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.65 0.22 280)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                Education
              </h2>
            </div>

            <div className="relative pl-8 md:pl-12">
              {/* Timeline line */}
              <div
                className="absolute left-3 md:left-5 top-0 bottom-0 w-0.5"
                style={{
                  background:
                    "linear-gradient(to bottom, oklch(0.65 0.22 280), oklch(0.78 0.18 195 / 0))",
                }}
              />

              {/* Timeline node */}
              <div
                className="absolute left-0 md:left-2 top-8 w-6 h-6 rounded-full border-2 flex items-center justify-center"
                style={{
                  borderColor: "oklch(0.65 0.22 280)",
                  background: "oklch(0.09 0.006 250)",
                  boxShadow: "0 0 12px oklch(0.65 0.22 280 / 0.5)",
                }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "oklch(0.65 0.22 280)" }}
                />
              </div>

              {/* Education card */}
              <div
                className="glow-card rounded-2xl p-6 md:p-8"
                style={{
                  background: "oklch(0.16 0.01 250)",
                  border: "1px solid oklch(0.22 0.015 250)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap
                        className="w-5 h-5"
                        style={{ color: "oklch(0.65 0.22 280)" }}
                      />
                      <span
                        className="text-xs font-outfit font-semibold uppercase tracking-widest"
                        style={{ color: "oklch(0.65 0.22 280)" }}
                      >
                        Bachelor of Science
                      </span>
                    </div>
                    <h3 className="font-sora font-bold text-xl md:text-2xl text-foreground mb-1">
                      Information Technology
                    </h3>
                    <p className="font-outfit text-muted-foreground text-base">
                      Sankara College of Science and Commerce
                    </p>
                    <p className="font-outfit text-sm text-muted-foreground mt-1">
                      Coimbatore, Tamil Nadu
                    </p>
                  </div>
                  <div
                    className="px-4 py-2 rounded-full font-sora font-bold text-sm"
                    style={{
                      background: "oklch(0.65 0.22 280 / 0.15)",
                      border: "1px solid oklch(0.65 0.22 280 / 0.4)",
                      color: "oklch(0.65 0.22 280)",
                    }}
                  >
                    2022 – 2025
                  </div>
                </div>

                <div
                  className="mt-6 pt-6 flex flex-wrap gap-3"
                  style={{ borderTop: "1px solid oklch(0.22 0.015 250)" }}
                >
                  {[
                    "Java",
                    "Python",
                    "C++",
                    "HTML",
                    "Data Structures",
                    "DBMS",
                    "Machine Learning",
                  ].map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 text-xs font-outfit rounded-md"
                      style={{
                        background: "oklch(0.78 0.18 195 / 0.08)",
                        border: "1px solid oklch(0.78 0.18 195 / 0.15)",
                        color: "oklch(0.78 0.18 195 / 0.8)",
                      }}
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* ── Skills Section ── */}
        <RevealSection id="skills" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.78 0.18 195)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                Technical Skills
              </h2>
            </div>

            <div
              className="rounded-2xl p-6 md:p-10 space-y-8"
              style={{
                background: "oklch(0.16 0.01 250)",
                border: "1px solid oklch(0.22 0.015 250)",
              }}
            >
              {skills.map((skill, i) => (
                <SkillBar key={skill.name} {...skill} index={i} />
              ))}
            </div>

            <p className="mt-6 text-center text-sm font-outfit text-muted-foreground">
              Proficiency levels based on academic coursework and personal
              projects
            </p>
          </div>
        </RevealSection>

        {/* ── Projects Section ── */}
        <RevealSection id="projects" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-12">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.65 0.22 280)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                Projects
              </h2>
            </div>

            <div
              data-ocid="projects.item.1"
              className="glow-card rounded-2xl overflow-hidden"
              style={{
                background: "oklch(0.16 0.01 250)",
                border: "1px solid oklch(0.22 0.015 250)",
              }}
            >
              {/* Project image */}
              <div className="relative h-56 md:h-72 overflow-hidden">
                <img
                  src="/assets/generated/fake-news-detection.dim_800x450.jpg"
                  alt="Fake News Detection Project"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 40%, oklch(0.16 0.01 250) 100%)",
                  }}
                />
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-outfit font-semibold"
                  style={{
                    background: "oklch(0.65 0.22 280 / 0.9)",
                    color: "oklch(0.98 0.005 220)",
                  }}
                >
                  Final Year Project
                </div>
              </div>

              {/* Project content */}
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-3">
                  <BrainCircuit
                    className="w-6 h-6"
                    style={{ color: "oklch(0.78 0.18 195)" }}
                  />
                  <h3 className="font-sora font-bold text-xl md:text-2xl text-foreground">
                    Fake News Detection
                  </h3>
                </div>
                <p className="font-outfit text-muted-foreground leading-relaxed mb-6">
                  A machine learning-based system that detects and classifies
                  fake news articles using natural language processing
                  techniques. Developed to combat misinformation by analyzing
                  linguistic patterns, source credibility, and semantic context
                  across news datasets. Achieved strong accuracy through
                  ensemble model approaches.
                </p>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Python",
                    "Machine Learning",
                    "NLP",
                    "Scikit-learn",
                    "Final Year Project",
                  ].map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-outfit"
                      style={{
                        background:
                          tag === "Final Year Project"
                            ? "oklch(0.65 0.22 280 / 0.15)"
                            : "oklch(0.78 0.18 195 / 0.1)",
                        borderColor:
                          tag === "Final Year Project"
                            ? "oklch(0.65 0.22 280 / 0.4)"
                            : "oklch(0.78 0.18 195 / 0.25)",
                        color:
                          tag === "Final Year Project"
                            ? "oklch(0.65 0.22 280)"
                            : "oklch(0.78 0.18 195)",
                        border: "1px solid",
                      }}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* ── Languages Section ── */}
        <RevealSection className="py-16 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.72 0.20 160)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                Languages
              </h2>
            </div>

            <div className="flex flex-wrap gap-4">
              {[
                {
                  lang: "English",
                  level: "Fluent",
                  color: "oklch(0.78 0.18 195)",
                  bgColor: "oklch(0.78 0.18 195 / 0.1)",
                  borderColor: "oklch(0.78 0.18 195 / 0.3)",
                },
                {
                  lang: "Tamil",
                  level: "Native",
                  color: "oklch(0.72 0.20 160)",
                  bgColor: "oklch(0.72 0.20 160 / 0.1)",
                  borderColor: "oklch(0.72 0.20 160 / 0.3)",
                },
              ].map(({ lang, level, color, bgColor, borderColor }) => (
                <div
                  key={lang}
                  className="flex items-center gap-3 px-6 py-4 rounded-2xl"
                  style={{
                    background: bgColor,
                    border: `1px solid ${borderColor}`,
                  }}
                >
                  <Globe className="w-5 h-5" style={{ color }} />
                  <div>
                    <p className="font-sora font-semibold text-foreground">
                      {lang}
                    </p>
                    <p className="font-outfit text-xs mt-0.5" style={{ color }}>
                      {level}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* ── Contact Section ── */}
        <RevealSection id="contact" className="py-24 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-0.5"
                style={{ background: "oklch(0.78 0.18 195)" }}
              />
              <h2 className="font-sora font-bold text-3xl md:text-4xl text-foreground">
                Contact
              </h2>
            </div>
            <p className="font-outfit text-muted-foreground mb-12 ml-[52px]">
              Reach out for opportunities, collaborations, or just to say hi.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Email card */}
              <div
                className="glow-card group rounded-2xl p-6"
                style={{
                  background: "oklch(0.16 0.01 250)",
                  border: "1px solid oklch(0.22 0.015 250)",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: "oklch(0.78 0.18 195 / 0.15)",
                      border: "1px solid oklch(0.78 0.18 195 / 0.3)",
                    }}
                  >
                    <Mail
                      className="w-5 h-5"
                      style={{ color: "oklch(0.78 0.18 195)" }}
                    />
                  </div>
                  <span className="font-outfit font-medium text-sm text-muted-foreground uppercase tracking-widest">
                    Email
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="mailto:selvendran26@gmail.com"
                    className="font-outfit text-foreground text-sm break-all hover:text-primary transition-colors"
                  >
                    selvendran26@gmail.com
                  </a>
                  <CopyButton
                    value="selvendran26@gmail.com"
                    label="Email"
                    ocid="contact.email_button"
                  />
                </div>
              </div>

              {/* Phone card */}
              <div
                className="glow-card group rounded-2xl p-6"
                style={{
                  background: "oklch(0.16 0.01 250)",
                  border: "1px solid oklch(0.22 0.015 250)",
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{
                      background: "oklch(0.65 0.22 280 / 0.15)",
                      border: "1px solid oklch(0.65 0.22 280 / 0.3)",
                    }}
                  >
                    <Phone
                      className="w-5 h-5"
                      style={{ color: "oklch(0.65 0.22 280)" }}
                    />
                  </div>
                  <span className="font-outfit font-medium text-sm text-muted-foreground uppercase tracking-widest">
                    Phone
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <a
                    href="tel:+916369834137"
                    className="font-outfit text-foreground text-sm hover:text-secondary transition-colors"
                    style={{ "--tw-text-opacity": "1" } as React.CSSProperties}
                  >
                    +91 6369834137
                  </a>
                  <CopyButton
                    value="6369834137"
                    label="Phone number"
                    ocid="contact.phone_button"
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealSection>
      </main>

      {/* ── Footer ── */}
      <footer
        className="py-8 px-6 text-center"
        style={{ borderTop: "1px solid oklch(0.22 0.015 250)" }}
      >
        <p className="font-outfit text-muted-foreground text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-foreground font-medium">Selvendran</span>. Built
          with <span style={{ color: "oklch(0.72 0.18 25)" }}>♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
            style={{ color: "oklch(0.78 0.18 195)" }}
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
