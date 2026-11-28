import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  ExternalLink,
  Figma,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Palette,
  Sparkles,
  X,
} from 'lucide-react';
import { Toaster } from 'sonner';
import { CommandPalette, useCommandPalette } from './components/CommandPalette';
import { ContactForm } from './components/ContactForm';
import { ImageLightbox } from './components/ImageLightbox';
import { TypingSpeedChallenge } from './components/TypingSpeedChallenge';
import { EscapeRoom } from './pages/EscapeRoom';

const ORANGE = '#FF7A00';
const GITHUB_PROFILE = 'https://github.com/parthkachare';
const LINKEDIN_PROFILE = 'https://linkedin.com/in/parthkachare';

type Project = {
  title: string;
  description: string;
  image: string;
  category: 'Development' | 'Product';
  featured?: boolean;
  live?: string;
  github?: string;
};

const projects: Project[] = [
  {
    title: 'TheVMex',
    description: 'A focused digital product exploring a polished web experience and clear interaction patterns.',
    image: '/portfolio/thevmex.png',
    category: 'Product',
    featured: true,
  },
  {
    title: 'MoneyExpert',
    description: 'A finance-focused product concept designed to make complex information easier to understand.',
    image: '/portfolio/moneyexpert.png',
    category: 'Product',
    featured: true,
  },
  {
    title: 'E-Commerce Website',
    description: 'A responsive shopping experience with product discovery and purchase flows at its core.',
    image: '/portfolio/ecommerce.jpg',
    category: 'Development',
  },
  {
    title: 'Patient Management System',
    description: 'A healthcare interface concept centered on patient information and day-to-day workflows.',
    image: '/portfolio/patient-management.png',
    category: 'Development',
    featured: true,
  },
  {
    title: 'Sahara Animal Rescue Portal',
    description: 'A portal concept supporting animal rescue information, awareness, and community action.',
    image: '/portfolio/sahara-portal.png',
    category: 'Product',
  },
  {
    title: 'Weather Dashboard',
    description: 'A concise dashboard for scanning current conditions and weather information.',
    image: '/portfolio/weather-dashboard.jpg',
    category: 'Development',
  },
  {
    title: 'Personal Budget Tracker',
    description: 'A personal finance interface for organizing and reviewing everyday spending.',
    image: '/portfolio/budget-tracker.jpg',
    category: 'Development',
  },
  {
    title: 'Banking Transaction Manager',
    description: 'A structured transaction management experience for everyday banking activity.',
    image: '/portfolio/banking-manager.jpg',
    category: 'Development',
  },
  {
    title: 'ParthBlog',
    description: 'My independent writing space for notes on design, development, and building products.',
    image: '/portfolio/parthblog.png',
    category: 'Product',
    live: 'https://parthblog.space',
  },
];

const designProjects = [
  {
    title: 'Student Learning App',
    discipline: 'Product design · Mobile',
    image: '/portfolio/student-learning.png',
    note: 'A mobile learning experience focused on clear discovery and accessible study flows.',
  },
  {
    title: 'Job Portal',
    discipline: 'UX design · Dashboard',
    image: '/portfolio/job-portal.png',
    note: 'A structured portal concept for browsing opportunities and managing application information.',
  },
  {
    title: 'NGO Website',
    discipline: 'Web design · Responsive',
    image: '/portfolio/ngo-website.png',
    note: 'An editorial website concept designed to communicate purpose and guide visitors to action.',
  },
  {
    title: 'Spiritual Learning Platform',
    discipline: 'Product design · Learning',
    image: '/portfolio/spiritual-platform.png',
    note: 'A calm digital learning environment with content-led navigation and focused visual hierarchy.',
  },
];

const skillGroups = [
  {
    title: 'Frontend Development',
    icon: Code2,
    items: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    title: 'Backend Development',
    icon: Layers3,
    items: ['Supabase', 'APIs', 'Database workflows', 'Authentication concepts'],
  },
  {
    title: 'UI/UX Design',
    icon: Palette,
    items: ['Product design', 'Wireframing', 'Prototyping', 'Interaction design', 'Design systems'],
  },
  {
    title: 'Tools & Technologies',
    icon: Figma,
    items: ['Figma', 'Git & GitHub', 'Vite', 'Motion', 'Lucide'],
  },
];

const journey = [
  {
    label: 'Computer Science Engineering',
    title: 'Building a technical foundation',
    copy: 'Studying computer science while translating engineering concepts into usable digital products.',
    icon: GraduationCap,
  },
  {
    label: 'Independent product work',
    title: 'Designing and shipping',
    copy: 'Exploring frontend development and UI/UX through real portfolio projects across finance, healthcare, commerce, and social impact.',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Startup building',
    title: 'Thinking beyond the interface',
    copy: 'Developing product ideas with attention to the problem, user journey, visual system, and implementation.',
    icon: Sparkles,
  },
];

const navItems = [
  ['hero', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['design', 'Design'],
  ['experience', 'Experience'],
  ['github', 'GitHub'],
  ['certificates', 'Certificates'],
  ['contact', 'Contact'],
] as const;

const OpeningSequence = ({ onSkip }: { onSkip: () => void }) => (
  <motion.div
    className="intro-screen fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-[#080808] text-[#F4F1EA]"
    exit={{ opacity: 0, scale: 1.02 }}
    transition={{ duration: 0.45 }}
    aria-label="Portfolio introduction"
  >
    <div className="intro-orb" aria-hidden="true" />
    <div className="relative text-center">
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-[9px] uppercase tracking-[.4em] text-[#FF7A00]">
        Initializing creative environment
      </motion.p>
      <div className="mt-6 overflow-hidden">
        <motion.h1
          initial={{ y: '110%' }}
          animate={{ y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(2.8rem,9vw,7rem)] font-semibold leading-none tracking-[-.07em]"
        >
          PARTH KACHARE
        </motion.h1>
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 0.55 }} className="mt-4 font-mono text-[10px] uppercase tracking-[.24em]">
        Creative developer / UI designer
      </motion.p>
      <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.6 }} className="mx-auto mt-9 h-px w-52 origin-left bg-gradient-to-r from-[#FF7A00] to-transparent" />
    </div>
    <button onClick={onSkip} className="absolute right-6 top-6 font-mono text-[9px] uppercase tracking-[.18em] text-white/40 hover:text-white">
      Skip intro
    </button>
  </motion.div>
);

const ContextCursor = () => {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const dot = document.querySelector<HTMLElement>('.context-cursor');
    if (!dot) return;
    const move = (event: MouseEvent) => {
      dot.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const interactive = (event.target as HTMLElement).closest('a, button, [role="button"]');
      dot.dataset.active = interactive ? 'true' : 'false';
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div className="context-cursor" aria-hidden="true" />;
};

function App() {
  if (window.location.pathname === '/escape') return <EscapeRoom />;

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [introVisible, setIntroVisible] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('parth-os-intro'),
  );
  const [portfolioUnlocked, setPortfolioUnlocked] = useState(false);
  const { isOpen, setIsOpen } = useCommandPalette();

  useEffect(() => {
    if (!introVisible) return;
    const timer = window.setTimeout(() => {
      sessionStorage.setItem('parth-os-intro', 'seen');
      setIntroVisible(false);
    }, 2100);
    return () => window.clearTimeout(timer);
  }, [introVisible]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    document.title = 'Parth Kachare — Frontend Developer & UI/UX Designer';
    const description =
      'Portfolio of Parth Kachare, a Computer Science Engineering student, frontend developer, UI/UX designer, and startup builder.';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([id]) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.2, 0.5] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [portfolioUnlocked]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <div className="portfolio-shell parth-os-theme min-h-screen bg-[#09090B] text-[#F4F1EA]">
      <AnimatePresence>
        {introVisible && <OpeningSequence onSkip={() => {
          sessionStorage.setItem('parth-os-intro', 'seen');
          setIntroVisible(false);
        }} />}
      </AnimatePresence>
      <ContextCursor />
      <Toaster position="top-right" richColors />
      <a href="#main" className="skip-link">Skip to content</a>

      {portfolioUnlocked && <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <nav className="os-nav mx-auto flex max-w-[1240px] items-center justify-between border border-white/10 bg-[#0C0C0C]/95 px-3 py-2 text-white shadow-[0_16px_50px_rgba(0,0,0,.28)] backdrop-blur-xl">
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-2 rounded-xl px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00]"
            aria-label="Go to home"
          >
            <span className="grid size-8 place-items-center bg-[#FF7A00] text-sm font-bold">P/</span>
            <span className="hidden font-mono text-[11px] font-semibold tracking-[0.12em] sm:block">PARTH.OS</span>
          </button>

          <div className="hidden items-center gap-0.5 lg:flex">
            {navItems.map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className={`relative rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                  activeSection === id ? 'text-white' : 'text-white/55 hover:text-white'
                }`}
                aria-current={activeSection === id ? 'page' : undefined}
              >
                {activeSection === id && (
                  <motion.span layoutId="active-nav" className="absolute inset-x-3 -bottom-0.5 h-px bg-[#FF7A00]" />
                )}
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setIsOpen(true)}
              className="hidden rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 hover:border-white/20 hover:text-white sm:block"
              aria-label="Open command palette"
            >
              Ctrl K
            </button>
            <a
              href="/Parth_Kachare_Resume.pdf"
              download
              className="hidden items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black transition-colors hover:bg-[#FF7A00] hover:text-white sm:flex"
            >
              Resume <Download size={13} />
            </a>
            <button
              onClick={() => setMenuOpen((value) => !value)}
              className="grid size-9 place-items-center rounded-lg border border-white/10 lg:hidden"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="mx-auto mt-2 max-w-[1240px] rounded-2xl border border-white/10 bg-[#0C0C0C] p-2 text-white shadow-2xl lg:hidden"
            >
              {navItems.map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className={`block w-full rounded-xl px-4 py-3 text-left text-sm ${
                    activeSection === id ? 'bg-[#FF7A00] text-white' : 'text-white/65 hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              ))}
              <a href="/Parth_Kachare_Resume.pdf" download className="mt-2 flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm">
                Download resume <Download size={15} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>}

      <main id="main">
        <Hero
          scrollTo={scrollTo}
          unlocked={portfolioUnlocked}
          onEnter={() => setPortfolioUnlocked(true)}
        />
        {portfolioUnlocked && (
          <>
            <About />
            <Skills />
            <Projects onSelect={setSelectedProject} />
            <DesignShowcase onPreview={setLightboxIndex} />
            <Experience />
            <GitHubSection />
            <Credentials />
            <FunZone />
            <Contact />
          </>
        )}
      </main>

      {portfolioUnlocked && <Footer scrollTo={scrollTo} />}
      {portfolioUnlocked && <CommandPalette isOpen={isOpen} onClose={() => setIsOpen(false)} />}

      <AnimatePresence>
        {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
        {lightboxIndex !== null && (
          <ImageLightbox
            images={designProjects.map((project) => project.image)}
            currentIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Hero({ scrollTo, unlocked, onEnter }: { scrollTo: (id: string) => void; unlocked: boolean; onEnter: () => void }) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [entering, setEntering] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const dragStartX = useRef(0);

  const updateProgress = (clientX: number, element: HTMLElement) => {
    const bounds = element.getBoundingClientRect();
    setProgress(Math.max(0, Math.min(100, ((clientX - bounds.left) / bounds.width) * 100)));
  };

  const enterPortfolio = (keyboardOverride = false) => {
    if (unlocked || progress < 98 || (!hasDragged && !keyboardOverride)) return;
    setProgress(100);
    if (reduceMotion) {
      onEnter();
      window.setTimeout(() => scrollTo('about'), 50);
      return;
    }
    setEntering(true);
    window.setTimeout(() => {
      onEnter();
      setEntering(false);
      window.setTimeout(() => scrollTo('about'), 50);
    }, 850);
  };

  const handleHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!heroRef.current || event.pointerType === 'touch') return;
    const bounds = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--mouse-x', `${((event.clientX - bounds.left) / bounds.width - 0.5) * 2}`);
    heroRef.current.style.setProperty('--mouse-y', `${((event.clientY - bounds.top) / bounds.height - 0.5) * 2}`);
  };

  const handleSliderKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      setProgress((value) => Math.min(100, value + 10));
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      setProgress((value) => Math.max(0, value - 10));
    } else if (event.key === 'Home') {
      setProgress(0);
    } else if (event.key === 'End') {
      setProgress(100);
    } else if ((event.key === 'Enter' || event.key === ' ') && progress >= 98) {
      event.preventDefault();
      enterPortfolio(true);
    }
  };

  useEffect(() => {
    if (progress >= 98 && dragging && hasDragged) enterPortfolio();
  }, [progress, dragging, hasDragged]);

  return (
    <section
      id="hero"
      ref={heroRef}
      onPointerMove={handleHeroPointerMove}
      className={`os-hero portal-hero relative min-h-[100svh] overflow-hidden bg-[#09090B] px-5 pb-10 pt-28 text-[#F4F1EA] sm:px-8 sm:pt-32 ${entering ? 'is-entering' : ''}`}
      style={{ '--portal-progress': progress / 100 } as React.CSSProperties}
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-light" aria-hidden="true" />
      <div className="particle-field" aria-hidden="true">
        {[...Array(24)].map((_, index) => <i key={index} style={{ '--i': index } as React.CSSProperties} />)}
      </div>
      <div className="mx-auto flex min-h-[calc(100svh-9rem)] w-full max-w-[1500px] flex-col">
        <div className="hero-interface-row relative z-20 flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[8px] uppercase tracking-[.2em] text-white/35 sm:text-[9px]">
          <span className="flex items-center gap-2"><i className="size-1.5 rounded-full bg-emerald-400" /> System online</span>
          <span className="hidden sm:block">Building digital experiences</span>
          <span>Pune, India</span>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center py-10 sm:py-12">
          <div className="portal-object" aria-hidden="true">
            <div className="portal-halo" />
            <div className="portal-ring portal-ring-one" />
            <div className="portal-ring portal-ring-two" />
            <div className="portal-ring portal-ring-three" />
            <div className="portal-core"><i /><i /><i /></div>
            <div className="portal-crosshair" />
          </div>

          <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} className="hero-copy relative z-10">
            <p className="mb-4 font-mono text-[9px] uppercase tracking-[.24em] text-[#FF7A00] sm:mb-2">Frontend engineering / UI/UX design</p>
            <h1 className="kinetic-name" aria-label="Parth Kachare">
              <KineticWord word="PARTH" delay={0.08} />
              <KineticWord word="KACHARE." delay={0.24} accent />
            </h1>
            <div className="mt-6 grid items-end gap-7 sm:mt-3 lg:grid-cols-[1fr_360px]">
              <h2 className="max-w-3xl text-[clamp(1.45rem,3.5vw,4.2rem)] font-medium uppercase leading-[.92] tracking-[-.055em]">
                I build things<br />that move the web.
              </h2>
              <div className="lg:pb-2">
                <p className="max-w-sm text-xs leading-6 text-white/45 sm:text-sm">A digital space built through code and creativity. Exploring the edge between expressive interfaces and useful products.</p>
                <div className="mt-5 flex gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[.12em] text-white/35">Complete the entry sequence to explore the portfolio</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="relative z-20 border-t border-white/10 pt-4">
          <div>
            <div
              className="enter-slider relative h-12 touch-none select-none"
              role="slider"
              tabIndex={0}
              aria-label="Drag to enter portfolio"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              onKeyDown={handleSliderKeyDown}
              onPointerDown={(event) => {
                setDragging(true);
                setHasDragged(false);
                dragStartX.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!dragging) return;
                if (Math.abs(event.clientX - dragStartX.current) > 6) setHasDragged(true);
                updateProgress(event.clientX, event.currentTarget);
              }}
              onPointerUp={(event) => {
                setDragging(false);
                setHasDragged(false);
                event.currentTarget.releasePointerCapture(event.pointerId);
                if (progress < 98) setProgress(0);
              }}
              onPointerCancel={() => {
                setDragging(false);
                setHasDragged(false);
                setProgress(0);
              }}
            >
              <div className="enter-slider-fill" style={{ width: `${progress}%` }} />
              <span className="absolute left-16 top-1/2 -translate-y-1/2 font-mono text-[9px] uppercase tracking-[.18em] text-white/45">Drag to enter ↗</span>
              <motion.div className="enter-handle" style={{ left: `calc(${progress}% - ${progress * 0.48}px)` }} animate={{ scale: dragging ? 1.08 : 1 }}>
                <ArrowRight size={17} />
              </motion.div>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[8px] text-white/25">{Math.round(progress).toString().padStart(2, '0')}%</span>
            </div>
          </div>
        </div>
      </div>
      <div className="portal-transition" aria-hidden="true" />
    </section>
  );
}

function KineticWord({ word, delay, accent = false }: { word: string; delay: number; accent?: boolean }) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`kinetic-word ${accent ? 'is-accent' : ''}`} aria-hidden="true">
      {word.split('').map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          initial={reduceMotion ? false : { y: '110%', rotate: index % 2 ? 4 : -4, scaleY: 1.35 }}
          animate={{ y: 0, rotate: 0, scaleY: 1 }}
          transition={{ duration: 0.85, delay: delay + index * 0.035, ease: [0.16, 1, 0.3, 1] }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}

function About() {
  return (
    <section id="about" className="os-about section-pad bg-[#0B0B0D] text-[#F4F1EA]">
      <div className="mx-auto grid max-w-[1240px] gap-10 border-t border-black/10 pt-16 dark:border-white/10 lg:grid-cols-[.45fr_1fr]">
        <SectionLabel index="01" label="About" />
        <div>
          <h2 className="section-title max-w-4xl">
            A product-minded developer who cares about <span className="text-black/30 dark:text-white/30">how things work and how they feel.</span>
          </h2>
          <div className="mt-10 grid gap-8 text-sm leading-7 text-black/55 dark:text-white/55 md:grid-cols-2">
            <p>
              I’m a Computer Science Engineering student interested in frontend systems, interface design, and the decisions that turn an idea into a useful product.
            </p>
            <p>
              My process moves between Figma and code: understanding the problem, structuring the experience, refining the visual language, and building responsive interfaces that hold up in use.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap gap-2">
            {['Computer Science Engineering', 'Frontend Development', 'UI/UX Design', 'Startup Building'].map((item) => (
              <span key={item} className="tag">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [active, setActive] = useState(0);
  const selected = skillGroups[active];
  return (
    <section className="section-pad overflow-hidden bg-[#0C0C0C] text-white" aria-labelledby="skills-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[.45fr_1fr]">
          <SectionLabel index="02" label="Technology constellation" inverse />
          <div>
            <h2 id="skills-title" className="section-title">A connected technical universe.</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">Select a discipline to inspect the tools and ideas that shape my work.</p>
          </div>
        </div>
        <div className="constellation mt-14 grid min-h-[580px] overflow-hidden border border-white/10 lg:grid-cols-[1.25fr_.75fr]">
          <div className="relative min-h-[430px] border-b border-white/10 lg:border-b-0 lg:border-r">
            <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 700 520" preserveAspectRatio="none" aria-hidden="true">
              <path d="M350 260L130 130M350 260L555 105M350 260L585 370M350 260L180 410" stroke="#FF7A00" strokeWidth="1" strokeDasharray="4 9" />
              <circle cx="350" cy="260" r="150" fill="none" stroke="white" strokeOpacity=".12" />
              <circle cx="350" cy="260" r="235" fill="none" stroke="white" strokeOpacity=".06" />
            </svg>
            <div className="absolute left-1/2 top-1/2 grid size-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#FF7A00]/60 bg-[#FF7A00]/10 text-center font-mono text-[10px] uppercase tracking-wider text-[#FF7A00]">
              PARTH.OS<br />CORE
            </div>
            {skillGroups.map(({ title, icon: Icon }, index) => {
              const positions = ['left-[9%] top-[16%]', 'right-[9%] top-[12%]', 'right-[7%] bottom-[15%]', 'left-[14%] bottom-[12%]'];
              return (
                <button
                  key={title}
                  onClick={() => setActive(index)}
                  className={`constellation-node absolute ${positions[index]} ${active === index ? 'is-active' : ''}`}
                  aria-pressed={active === index}
                >
                  <Icon size={17} /><span>{title}</span>
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={selected.title} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="flex flex-col justify-between p-7 sm:p-10">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[.2em] text-[#FF7A00]">Active cluster · 0{active + 1}</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-.045em]">{selected.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/45">Tools used to move from a clear product idea to a responsive, considered digital experience.</p>
              </div>
              <div className="mt-12 space-y-0">
                {selected.items.map((item, index) => (
                  <div key={item} className="flex items-center justify-between border-t border-white/10 py-4 text-sm">
                    <span>{item}</span><span className="font-mono text-[9px] text-white/25">0{index + 1}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Projects({ onSelect }: { onSelect: (project: Project) => void }) {
  const [filter, setFilter] = useState<'All' | Project['category']>('All');
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);
  return (
    <section id="projects" className="os-projects section-pad bg-[#0D0D0F] text-[#F4F1EA]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 border-b border-black/10 pb-12 dark:border-white/10 lg:grid-cols-[.45fr_1fr]">
          <SectionLabel index="03" label="Project explorer" />
          <div>
            <h2 className="section-title">Projects built around real product ideas.</h2>
            <div className="mt-8 flex flex-wrap gap-2">
              {(['All', 'Development', 'Product'] as const).map((item) => (
                <button key={item} onClick={() => setFilter(item)} className={`project-filter ${filter === item ? 'is-active' : ''}`}>{item}</button>
              ))}
            </div>
          </div>
        </div>
        <motion.div layout className="project-explorer mt-10 grid auto-rows-[minmax(350px,auto)] gap-2 md:grid-cols-2 lg:grid-cols-12">
          {visibleProjects.map((project, index) => (
            <Reveal
              key={project.title}
              delay={(index % 3) * 0.05}
              className={index === 0 ? 'lg:col-span-8 lg:row-span-2' : index === 1 ? 'lg:col-span-4' : 'lg:col-span-4'}
            >
              <button onClick={() => onSelect(project)} className="project-card group h-full w-full text-left">
                <img src={project.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/5" />
                <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-start justify-between">
                    <span className="border border-white/20 bg-black/20 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.15em] backdrop-blur-md">{project.category}</span>
                    <span className="grid size-10 place-items-center rounded-full bg-white text-black transition-transform group-hover:rotate-45">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                  <div>
                    <p className="mb-2 text-xs text-white/45">0{index + 1}</p>
                    <h3 className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{project.title}</h3>
                    <p className="mt-3 max-w-lg text-sm leading-6 text-white/60">{project.description}</p>
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function DesignShowcase({ onPreview }: { onPreview: (index: number) => void }) {
  return (
    <section id="design" className="design-world section-pad overflow-hidden text-[#F4F1EA]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[.45fr_1fr]">
          <SectionLabel index="04" label="UI/UX design world" />
          <div>
            <h2 className="section-title">A studio for clarity, flow, and visual character.</h2>
          </div>
        </div>
        <div className="mt-20 space-y-20 sm:space-y-32">
          {designProjects.map((project, index) => (
            <Reveal key={project.title}>
              <article className={`design-project group grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] ${index % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
                <button
                  onClick={() => onPreview(index)}
                  className="device-stage relative min-h-[390px] overflow-hidden focus-visible:outline-2 focus-visible:outline-[#FF7A00]"
                  aria-label={`Open fullscreen preview of ${project.title}`}
                >
                  <div className="device-shadow" />
                  <img src={project.image} alt={`${project.title} project preview`} loading="lazy" className="absolute inset-[9%] h-[82%] w-[82%] object-contain transition duration-700 group-hover:scale-[1.035] group-hover:rotate-[-1deg]" />
                  <span className="absolute bottom-4 right-4 bg-black px-4 py-2 font-mono text-[9px] uppercase tracking-wider text-white">Open / fullscreen</span>
                </button>
                <div className="flex flex-col justify-between py-7 sm:p-10">
                  <div>
                    <div className="flex items-center justify-between border-b border-black/10 pb-5 dark:border-white/10">
                      <span className="eyebrow">{project.discipline}</span>
                      <span className="text-xs text-black/30 dark:text-white/30">0{index + 1}</span>
                    </div>
                    <h3 className="mt-10 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">{project.title}</h3>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-black/52 dark:text-white/52">{project.note}</p>
                  </div>
                  <div className="mt-14 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#FF7A00]">
                    <Figma size={15} /> Design environment / Figma
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="os-journey section-pad overflow-hidden bg-[#0A0A0C] text-[#F4F1EA]">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[.45fr_1fr]">
          <SectionLabel index="05" label="Journey through space" />
          <h2 className="section-title">Learning in public.<br />Building through practice.</h2>
        </div>
        <div className="journey-track mt-16 flex snap-x gap-0 overflow-x-auto pb-8">
          {journey.map(({ label, title, copy, icon: Icon }, index) => (
            <article key={title} className="journey-panel relative min-w-[86vw] snap-center border-l border-black/15 px-7 py-10 dark:border-white/15 sm:min-w-[520px] sm:px-12">
                <div className="absolute left-0 top-0 size-3 -translate-x-1/2 rounded-full bg-[#FF7A00] shadow-[0_0_24px_#FF7A00]" />
                <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-wider text-black/35 dark:text-white/35">
                  <span>Milestone 0{index + 1}</span><Icon size={15} />
                </div>
                <div className="mt-24">
                  <p className="eyebrow">{label}</p>
                  <h3 className="mt-4 text-3xl font-semibold tracking-[-.045em]">{title}</h3>
                  <p className="mt-6 max-w-md text-sm leading-7 text-black/52 dark:text-white/52">{copy}</p>
                </div>
              </article>
          ))}
        </div>
        <p className="mt-3 font-mono text-[9px] uppercase tracking-wider text-black/30 dark:text-white/30">Swipe or scroll horizontally →</p>
      </div>
    </section>
  );
}

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

function GitHubSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('https://api.github.com/users/parthkachare/repos?sort=updated&per_page=12', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('GitHub request failed');
        return response.json();
      })
      .then((data: GitHubRepo[]) => setRepos(data.filter((repo) => !repo.fork).slice(0, 4)))
      .catch((error) => {
        if (error.name !== 'AbortError') setFailed(true);
      });
    return () => controller.abort();
  }, []);

  const languages = useMemo(() => [...new Set(repos.map((repo) => repo.language).filter(Boolean))], [repos]);

  return (
    <section id="github" className="section-pad bg-[#0C0C0C] text-white">
      <div className="mx-auto max-w-[1240px]">
        <div className="grid gap-8 lg:grid-cols-[.45fr_1fr]">
          <SectionLabel index="06" label="Live developer identity" inverse />
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
            <h2 className="section-title max-w-3xl">The code is part of the story.</h2>
            <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="secondary-button border-white/15 text-white hover:bg-white hover:text-black">
              GitHub profile <ExternalLink size={15} />
            </a>
          </div>
        </div>

        <div className="mt-14 overflow-hidden border border-white/10 bg-white/[.035] p-4 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-4">
            <p className="text-sm font-medium">Public contribution activity</p>
            <p className="text-xs text-white/35">Live GitHub data</p>
          </div>
          <img
            src="https://ghchart.rshah.org/FF7A00/parthkachare"
            alt="Parth Kachare's GitHub contribution graph"
            loading="lazy"
            className="min-w-[720px] rounded-md bg-white p-4"
          />
        </div>

        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {repos.map((repo) => (
            <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="group border border-white/10 p-6 transition-colors hover:border-[#FF7A00]/60 hover:bg-white/[.04]">
              <div className="flex items-center justify-between">
                <Github size={17} className="text-white/45" />
                <ArrowUpRight size={16} className="transition-transform group-hover:rotate-45" />
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight">{repo.name}</h3>
              <p className="mt-3 min-h-10 text-sm leading-6 text-white/45">{repo.description || 'Public GitHub repository'}</p>
              <div className="mt-6 flex items-center gap-4 text-xs text-white/35">
                {repo.language && <span>{repo.language}</span>}
                <span>{repo.stargazers_count} stars</span>
              </div>
            </a>
          ))}
        </div>
        {languages.length > 0 && (
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs text-white/35">Languages in recent public repositories</span>
            {languages.map((language) => <span key={language} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/65">{language}</span>)}
          </div>
        )}
        {failed && <p className="mt-6 text-sm text-white/40">Live repositories are temporarily unavailable. The GitHub profile remains accessible above.</p>}
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section id="certificates" className="os-credentials section-pad bg-[#0D0D0F] text-[#F4F1EA]" aria-labelledby="credentials-title">
      <div className="mx-auto grid max-w-[1240px] gap-8 border-b border-black/10 pb-16 dark:border-white/10 lg:grid-cols-[.45fr_1fr]">
        <SectionLabel index="07" label="Credentials archive" />
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 id="credentials-title" className="section-title">Education & certifications.</h2>
            <p className="mt-5 text-sm leading-7 text-black/50 dark:text-white/50">Only verifiable information is shown here. Credential names and links can be added when supplied.</p>
          </div>
          <article className="certificate-sheet relative overflow-hidden border border-black/10 bg-[#E9E3D8] p-7 text-black dark:border-white/10">
            <div className="absolute right-6 top-6 size-16 rounded-full border border-[#FF7A00]/40" />
            <GraduationCap className="text-[#FF7A00]" size={22} />
            <p className="mt-10 text-xs uppercase tracking-[0.14em] text-black/40 dark:text-white/40">Education</p>
            <h3 className="mt-2 text-xl font-semibold">Computer Science Engineering</h3>
            <p className="mt-3 text-sm leading-6 text-black/50 dark:text-white/50">Current area of study.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function FunZone() {
  const [showTyping, setShowTyping] = useState(false);
  return (
    <section className="os-playground section-pad bg-[#09090B] text-[#F4F1EA]" aria-labelledby="fun-zone-title">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Optional detour</p>
            <h2 id="fun-zone-title" className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">Fun zone.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-black/45 dark:text-white/45">Two small interactive experiences, kept separate from the core portfolio.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <button onClick={() => setShowTyping((value) => !value)} className="group flex min-h-60 flex-col justify-between bg-[#FF7A00] p-7 text-left text-white sm:p-9">
            <div className="flex items-center justify-between"><Code2 size={23} /><ArrowDownRight className="transition-transform group-hover:translate-x-1 group-hover:translate-y-1" /></div>
            <div><p className="text-xs uppercase tracking-[0.14em] text-white/60">Supabase leaderboard</p><h3 className="mt-3 text-3xl font-semibold tracking-tight">Typing Speed Challenge</h3></div>
          </button>
          <a href="/escape" className="group flex min-h-60 flex-col justify-between bg-[#171717] p-7 text-white sm:p-9">
            <div className="flex items-center justify-between"><Sparkles size={23} className="text-[#FF7A00]" /><ArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div>
            <div><p className="text-xs uppercase tracking-[0.14em] text-white/40">11 puzzle screens</p><h3 className="mt-3 text-3xl font-semibold tracking-tight">Escape the Portfolio</h3></div>
          </a>
        </div>
        <AnimatePresence>
          {showTyping && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <TypingSpeedChallenge />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-scene section-pad overflow-hidden bg-[#090909] text-white">
      <div className="mx-auto max-w-[1240px]">
        <p className="contact-marquee mb-20 whitespace-nowrap text-[clamp(3rem,10vw,9rem)] font-semibold leading-none tracking-[-.075em] text-white/[.035]" aria-hidden="true">LET'S BUILD SOMETHING EXTRAORDINARY ·</p>
        <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Final scene / Start a conversation</p>
            <h2 className="mt-5 text-[clamp(3rem,7vw,6.6rem)] font-semibold leading-[.86] tracking-[-0.07em]">LET'S BUILD<br /><span className="text-[#FF7A00]">SOMETHING</span><br />EXTRAORDINARY.</h2>
            <p className="mt-7 max-w-lg text-sm leading-7 text-white/45">Tell me about the product, design challenge, or opportunity. Email is the best way to reach me.</p>
            <div className="mt-10 space-y-3">
              <ContactLink href="mailto:parthuidesigns@gmail.com" icon={Mail} label="Email" value="parthuidesigns@gmail.com" />
              <ContactLink href={LINKEDIN_PROFILE} icon={Linkedin} label="LinkedIn" value="linkedin.com/in/parthkachare" external />
              <ContactLink href={GITHUB_PROFILE} icon={Github} label="GitHub" value="github.com/parthkachare" external />
            </div>
          </div>
          <div className="border border-white/10 bg-white/[.025] p-6 text-white sm:p-10">
            <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-6">
              <p className="text-sm font-medium">Project enquiry</p>
              <span className="flex items-center gap-2 text-xs text-white/40"><span className="size-1.5 rounded-full bg-emerald-500" /> Available</span>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ scrollTo }: { scrollTo: (id: string) => void }) {
  return (
    <footer className="os-footer bg-[#070708] px-5 py-10 text-white sm:px-8">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div><div className="grid size-10 place-items-center rounded-xl bg-[#FF7A00] text-sm font-bold">PK</div><p className="mt-4 max-w-sm text-sm leading-6 text-white/45">Frontend developer, UI/UX designer, CSE student, and startup builder.</p></div>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {navItems.map(([id, label]) => <button key={id} onClick={() => scrollTo(id)} className="text-xs text-white/45 hover:text-white">{label}</button>)}
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-6 text-xs text-white/30 sm:flex-row">
          <p>© {new Date().getFullYear()} Parth Kachare</p>
          <div className="flex gap-5"><a href="https://parthblog.space" target="_blank" rel="noreferrer" className="hover:text-white">Blog</a><a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="hover:text-white">GitHub</a><a href={LINKEDIN_PROFILE} target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.article role="dialog" aria-modal="true" aria-labelledby="project-title" className="max-h-[94vh] w-full max-w-6xl overflow-auto bg-[#F4F4F1] text-black dark:bg-[#151515] dark:text-white" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} onClick={(event) => event.stopPropagation()}>
        <div className="relative aspect-[16/7] overflow-hidden bg-black">
          <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" />
          <button onClick={onClose} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-black/65 text-white backdrop-blur" aria-label="Close project details"><X size={18} /></button>
        </div>
        <div className="p-7 sm:p-12">
          <p className="eyebrow">{project.category} project</p>
          <h2 id="project-title" className="mt-3 text-4xl font-semibold tracking-[-0.05em]">{project.title}</h2>
          <div className="mt-10 grid gap-10 border-t border-black/10 pt-10 dark:border-white/10 md:grid-cols-[.8fr_1.2fr]">
            <p className="font-mono text-[9px] uppercase tracking-[.18em] text-black/35 dark:text-white/35">Case study / Overview</p>
            <div>
              <p className="max-w-2xl text-base leading-8 text-black/60 dark:text-white/60">{project.description}</p>
              <div className="mt-10 grid gap-7 sm:grid-cols-2">
                {[
                  ['Problem', 'A detailed problem statement has not been published for this project.'],
                  ['Solution', 'A detailed solution narrative has not been published for this project.'],
                  ['My role', 'Independent portfolio project. Detailed role information has not been published.'],
                  ['Technology', 'Project-specific technology details have not been supplied.'],
                ].map(([label, value]) => (
                  <div key={label}><p className="eyebrow">{label}</p><p className="mt-2 text-sm leading-6 text-black/50 dark:text-white/50">{value}</p></div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-9 flex flex-wrap gap-3 border-t border-black/10 pt-6 dark:border-white/10">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="primary-button">View live <ExternalLink size={15} /></a>}
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="secondary-button">View code <Github size={15} /></a>}
            {!project.live && !project.github && <p className="text-xs text-black/40 dark:text-white/40">Public project links have not been provided.</p>}
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function ContactLink({ href, icon: Icon, label, value, external = false }: { href: string; icon: typeof Mail; label: string; value: string; external?: boolean }) {
  return (
    <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined} className="group flex items-center gap-4 border-t border-black/10 py-4 dark:border-white/10">
      <Icon size={17} className="text-[#FF7A00]" />
      <div className="min-w-0 flex-1"><p className="text-[10px] uppercase tracking-[0.14em] text-black/35 dark:text-white/35">{label}</p><p className="truncate text-sm font-medium">{value}</p></div>
      <ArrowUpRight size={15} className="transition-transform group-hover:rotate-45" />
    </a>
  );
}

function SectionLabel({ index, label, inverse = false }: { index: string; label: string; inverse?: boolean }) {
  return <div className={`flex items-start gap-3 text-xs uppercase tracking-[0.16em] ${inverse ? 'text-white/35' : 'text-black/35 dark:text-white/35'}`}><span>{index}</span><span className={`mt-[7px] h-px w-8 ${inverse ? 'bg-white/25' : 'bg-black/20 dark:bg-white/20'}`} /><span>{label}</span></div>;
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: 0.5, delay }}>
      {children}
    </motion.div>
  );
}

export default App;
