import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import portrait from "@/assets/sobhikadevi_portrait.jpg.asset.json";
import moonImg from "@/assets/moon_hd.webp.asset.json";
import { Braces, CodeXml, Coffee, Github, Linkedin, Mail, Phone } from "lucide-react";
import resume from "@/assets/Sobhikadevi_Resume.pdf.asset.json";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sobhikadevi S — Software Developer Portfolio" },
      {
        name: "description",
        content: "Explore Sobhikadevi S's portfolio showcasing technical skills, Python, Java, React, TypeScript, machine learning projects and web development."
      },
      {
        property: "og:title",
        content: "Sobhikadevi S | Personal Portfolio"
      },
      {
        property: "og:description",
        content: "Explore my technical skills, projects and web development journey."
      },
      {
        property: "og:type",
        content: "website"
      },
      {
        property: "og:url",
        content: "https://portfolio1.sobhikadevi2005.workers.dev/"
      },
      {
        property: "og:image",
        content: "https://portfolio1.sobhikadevi2005.workers.dev/assets/sobhikadevi_portrait.jpg"
      },
      {
        property: "og:image:alt",
        content: "Sobhikadevi S - Portfolio"
      },
      {
        name: "twitter:card",
        content: "summary_large_image"
      },
      {
        name: "twitter:title",
        content: "Sobhikadevi S | Personal Portfolio"
      },
      {
        name: "twitter:description",
        content: "Explore my technical skills and projects."
      },
      {
        name: "twitter:image",
        content: "https://portfolio1.sobhikadevi2005.workers.dev/assets/sobhikadevi_portrait.jpg"
      }
    ],
  }),
  component: Index,
});


const EMAIL = "sobhikadevisolaikumar125@gmail.com";
const GITHUB = "https://github.com/Sobhika-hub-code";
const LINKEDIN = "https://linkedin.com/in/sobhikadevi-s";

const skills: { title: string; items: string[] }[] = [
  { title: "Languages", items: ["Python", "Java", "C", "C++", "JavaScript"] },
  { title: "Core CS", items: ["Data Structures & Algorithms", "OOP", "DBMS"] },
  { title: "Web Development", items: ["HTML", "CSS", "JavaScript", "Flask", "Responsive Design", "Automation & Scripting"] },
  { title: "ML & Data", items: ["TensorFlow", "Keras", "CNN", "OpenCV", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly", "Streamlit", "BeautifulSoup", "Scrapy"] },
  { title: "Databases", items: ["MySQL", "Oracle", "RDBMS"] },
  { title: "Tools & Soft Skills", items: ["Git", "GitHub", "Visual Studio", "Agile", "Teamwork", "Communication", "Adaptability"] },
];

const projects = [
  { name: "Plant Disease Prediction", tag: "Deep Learning", stack: ["Python", "TensorFlow", "Keras", "OpenCV", "Flask", "Streamlit"], points: ["CNN model that detects plant diseases from leaf images with 92% accuracy.", "Preprocessing pipeline (resizing, normalization, augmentation) and a real-time Streamlit app."], stat: "92%", statLabel: "accuracy" },
  { name: "Visual Cryptography System", tag: "Security", stack: ["Java", "Applet", "Image Processing"], points: ["Splits an image into two XOR-encrypted shares, recoverable only when combined.", "Run-Length Encoding compression plus a GUI for share generation and recovery."], stat: "2", statLabel: "secure shares" },
  { name: "Brick Breaker Game", tag: "Game Dev", stack: ["Python", "Pygame", "OOP"], points: ["2D game with collision detection, scoring, lives and difficulty scaling.", "Built with clean, modular object-oriented classes."], stat: "OOP", statLabel: "modular design" },
  { name: "Responsive Portfolio", tag: "Web Development", stack: ["React", "TypeScript", "Tailwind CSS", "TanStack Start"], points: ["This personal portfolio showcases my skills, projects, experience, education, and certifications across desktop and mobile screens.", "Black-and-lavender theme with animated moon and stars, interactive cards, contact links, and a downloadable resume."], stat: "Web", statLabel: "personal portfolio", href: "#top" },
];

const experience = [
  { role: "Python Development Intern", org: "Cognifyz Technologies", date: "Sep 2026 – Oct 2026", points: ["Python programs with functions, file I/O, string handling and the random module, including validators and games.", "Web scraper (BeautifulSoup, Scrapy), Matplotlib/Seaborn/Plotly visualizations and an automation script."] },
  { role: "Process Associate", org: "Genpact, Madurai", date: "Dec 2025 – Present", points: ["Process and validate business data to meet accuracy, compliance and quality targets.", "Identify and resolve process errors through structured, detail-oriented review."] },
  { role: "Trainee (Part-time)", org: "Apex Computer Education, Madurai", date: "Jun 2025 – Dec 2025", points: ["Guided learners in Python, Java and web development labs; troubleshot software and hardware issues."] },
  { role: "Developer Intern", org: "SyncaSpherE Technologies, Madurai", date: "Aug 2024 – Mar 2025", points: ["Contributed to web apps and Python modules using Git workflows in an Agile team.", "Debugged and tested features; supported documentation and deployment of live projects."] },
];

const education = [
  { degree: "M.Sc. Computer Science", school: "Madurai Kamaraj University (Distance)", date: "2025 – 2027", score: "Pursuing" },
  { degree: "B.Sc. Computer Science", school: "Fatima College, Madurai", date: "2022 – 2025", score: "90%" },
  { degree: "HSC & SSLC", school: "Madurai Aruppukottai Nadar Uravinmurai GHSS", date: "2020 – 2022", score: "89% & 86%" },
];

const certs = ["PGDCA — Post Graduate Diploma in Computer Applications", "Diploma in C++ (Data Structures & OOP)", "Java Programming (Core Java, OOP, J2EE)", "Artificial Intelligence Programmer", "NPTEL: Cloud Computing & Distributed Systems"];

const nav = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];

function Background() {
  const stars = Array.from({ length: 90 }, (_, i) => i);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="orb bg-primary h-[26rem] w-[26rem] -left-32 top-20" />
      <div className="orb bg-accent h-[30rem] w-[30rem] left-[30%] bottom-[-12rem]" style={{ animationDelay: "-14s" }} />
      <div className="star-drift absolute inset-0">
      {stars.map((i) => {
        const size = (i % 3) + 1;
        return <span key={i} className="star" style={{ width: size, height: size, left: `${(i * 61.7) % 100}%`, top: `${(i * 37.3) % 100}%`, animationDelay: `${-(i % 11) * 0.4}s`, animationDuration: `${3 + (i % 5)}s` }} />;
      })}
      </div>
      <span className="shooting" style={{ right: "10%", top: "8%" }} />
      <span className="shooting" style={{ right: "40%", top: "20%", animationDelay: "-4.5s" }} />
      <Moon />
    </div>
  );
}

const roles = ["Software Developer", "Python Developer", "Java Developer"];

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <p className="font-display mt-5 text-2xl font-semibold md:text-3xl" aria-live="polite">
      <span className="text-muted-foreground">I'm a </span>
      <span key={i} className="role-in inline-block text-primary">{roles[i]}</span>
    </p>
  );
}

function Moon() {
  return (
    <div className="moon-wrap absolute right-[3%] top-[7%] h-36 w-36 md:h-48 md:w-48">
      <img src={moonImg.url} alt="" width={700} height={700} fetchPriority="high" className="h-full w-full" />
    </div>
  );
}

function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = ""; };
  return <div ref={ref} onMouseMove={move} onMouseLeave={leave} className={`tilt ${className}`}>{children}</div>;
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Section({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <p className="font-display text-sm uppercase tracking-[0.25em] text-primary">{label}</p>
        <h2 className="font-display mt-2 text-3xl font-semibold md:text-4xl">{title}</h2>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}

const card = "rounded-2xl border border-border bg-card/70 backdrop-blur-md hover:border-primary/60 hover:shadow-[0_30px_60px_-20px_var(--primary-glow)]";

function Index() {
  return (
    <div className="relative min-h-screen text-foreground">
      <Background />

      <header className="sticky top-0 z-20 border-b border-border bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-display text-lg font-bold">S<span className="text-primary">.</span>Sobhikadevi</a>
          <nav className="hidden gap-7 text-sm text-muted-foreground md:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="transition hover:text-primary">{n}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={`mailto:${EMAIL}`} className="hidden rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-primary hover:text-primary sm:inline-block">Hire me</a>
            <a href={resume.url} download="Sobhikadevi_Resume.pdf" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_-4px_var(--primary-glow)] transition hover:-translate-y-0.5 hover:bg-primary-glow">
              <svg aria-hidden width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14" /></svg>
              Download Resume
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto flex min-h-[88vh] max-w-6xl justify-center px-6 py-20 lg:grid lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-12 flex flex-col">
          <div>
            <h1 className="font-display mt-6 text-5xl font-bold leading-[1.05] md:text-7xl">
              Hi, I'm <span className="text-gradient">Sobhikadevi S</span>
            </h1>
            <RotatingRole />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/90">
              Computer Science graduate with a strong foundation in Python, Java, and web development. Experienced in building software applications through internships and academic projects, with skills in problem-solving, debugging, and machine learning. Committed to continuous learning and delivering reliable, efficient, and user-focused solutions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition hover:bg-primary-glow">View my work</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition hover:border-primary hover:text-primary"><Github size={18} />GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-medium transition hover:border-primary hover:text-primary"><Linkedin size={18} />LinkedIn</a>
            </div>
          </div>
          <div className="mt-16 flex justify-center lg:mt-0">
            <Tilt className="relative rounded-[2rem] border border-primary/40 bg-card/70 p-3 shadow-[0_40px_80px_-30px_var(--primary-glow)] backdrop-blur-md">
              <div className="relative h-96 w-72 overflow-hidden rounded-[1.6rem] md:h-[28rem] md:w-80">
                <img src={portrait.url} alt="Sobhikadevi S" width={1024} height={1536} fetchPriority="high" className="h-full w-full object-cover object-top" />
              </div>
            </Tilt>
          </div>
        </section>

        <Section id="about" label="About" title="Learning fast, delivering reliable code">
          <Reveal className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                I'm a Computer Science graduate with hands-on experience in Python and Java, gained through internships in web development and Python development. During my web development internship, I built responsive web pages using HTML, CSS, and JavaScript, tested features, fixed bugs, and supported deployment. In my Python development internship, I worked on Python programs involving problem solving and clean, well-structured code.
              </p>
              <p>
                Beyond internships, I've built projects such as a CNN-based plant disease prediction app in Python and a Java-based visual cryptography system. I enjoy learning new technologies and take care to work accurately. I'm looking for an entry-level developer opportunity where I can apply my skills and keep growing.
              </p>
            </div>
            <div className="about-code-art relative mx-auto aspect-square w-full max-w-96" role="img" aria-label="Animated software development illustration featuring Python, Java, and web development">
              <svg className="absolute inset-0 h-full w-full text-primary" viewBox="0 0 384 384" fill="none" aria-hidden="true">
                <circle cx="192" cy="192" r="134" stroke="currentColor" strokeOpacity="0.16" />
                <circle cx="192" cy="192" r="104" stroke="currentColor" strokeOpacity="0.12" strokeDasharray="3 9" />
                <path d="M192 58V144M192 240V326M58 192H144M240 192H326" stroke="currentColor" strokeOpacity="0.25" />
                <circle className="about-code-signal" cx="192" cy="58" r="4" fill="currentColor" />
                <circle className="about-code-signal" cx="326" cy="192" r="4" fill="currentColor" />
                <circle className="about-code-signal" cx="192" cy="326" r="4" fill="currentColor" />
                <circle className="about-code-signal" cx="58" cy="192" r="4" fill="currentColor" />
              </svg>
              <div className="about-code-center absolute inset-[34%] flex items-center justify-center rounded-full border border-primary/40 bg-background text-primary">
                <CodeXml size={56} strokeWidth={1.3} aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 top-[7%] flex justify-center"><span className="bg-background px-4 py-2 font-display text-sm text-primary">Python</span></div>
              <div className="absolute right-0 top-[44%] flex items-center gap-2 bg-background px-3 py-2 text-sm text-foreground"><Coffee size={18} className="text-primary" aria-hidden="true" />Java</div>
              <div className="absolute inset-x-0 bottom-[7%] flex justify-center"><span className="bg-background px-4 py-2 font-display text-sm text-primary">ML</span></div>
              <div className="absolute left-0 top-[44%] flex items-center gap-2 bg-background px-3 py-2 text-sm text-foreground"><Braces size={18} className="text-primary" aria-hidden="true" />Web</div>
            </div>
          </Reveal>
        </Section>

        <Section id="skills" label="Skills" title="Technical toolkit">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <Reveal key={s.title}><Tilt className={`${card} p-6`}>
                <h3 className="font-display font-semibold text-primary">{s.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((i) => <span key={i} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{i}</span>)}
                </div>
              </Tilt></Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" label="Projects" title="Things I've built">
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((p) => (
              <Reveal key={p.name}><Tilt className={`${card} flex flex-col p-7`}>
                <div className="flex items-start justify-between gap-4">
                  <span className="rounded-full border border-primary/30 px-3 py-1 text-xs text-primary">{p.tag}</span>
                  <div className="text-right"><p className="font-display text-2xl font-bold text-gradient">{p.stat}</p><p className="text-xs text-muted-foreground">{p.statLabel}</p></div>
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold">{p.name}</h3>
                <ul className="mt-4 flex-1 space-y-2 text-sm text-muted-foreground">
                  {p.points.map((pt) => <li key={pt} className="flex gap-2"><span className="text-primary">▹</span>{pt}</li>)}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((t) => <span key={t} className="text-xs text-accent-foreground">#{t}</span>)}</div>
                 <a href={"href" in p ? p.href : GITHUB} target={"href" in p ? undefined : "_blank"} rel={"href" in p ? undefined : "noreferrer"} className="mt-6 text-sm font-medium text-primary hover:underline">{"href" in p ? "View this portfolio →" : "View on GitHub →"}</a>
              </Tilt></Reveal>
            ))}
          </div>
        </Section>

        <Section id="experience" label="Experience" title="Where I've worked">
          <div className="relative space-y-8 border-l border-border pl-8">
            {experience.map((e) => (
              <Reveal key={e.role + e.org} className="relative">
                <span className="absolute -left-[2.4rem] top-2 h-3.5 w-3.5 rounded-full border-2 border-primary bg-background" />
                <Tilt className={`${card} p-6`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold">{e.role} <span className="text-primary">@ {e.org}</span></h3>
                    <span className="text-sm text-muted-foreground">{e.date}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                    {e.points.map((pt) => <li key={pt} className="flex gap-2"><span className="text-primary">▹</span>{pt}</li>)}
                  </ul>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="education" label="Education" title="Education & certifications">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              {education.map((e) => (
                <Reveal key={e.degree}><Tilt className={`${card} grid grid-cols-[minmax(0,1fr)_auto] gap-4 p-5`}>
                  <div className="min-w-0"><h3 className="font-display font-semibold">{e.degree}</h3><p className="text-sm text-muted-foreground">{e.school} · {e.date}</p></div>
                  <span className="font-display self-center font-bold text-primary">{e.score}</span>
                </Tilt></Reveal>
              ))}
            </div>
            <Reveal className={`${card} p-6`}>
              <h3 className="font-display font-semibold text-primary">Certifications</h3>
              <ul className="mt-4 space-y-3">
                {certs.map((c) => <li key={c} className="flex gap-3 text-sm"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />{c}</li>)}
              </ul>
            </Reveal>
          </div>
        </Section>

        <Section id="contact" label="Contact" title="Let's Connect">
          <Reveal className={`${card} p-10 text-center`}>
            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted-foreground">
              I'm a Computer Science graduate passionate about software development, and I'm open to developer roles, collaborations, and meaningful conversations. Feel free to reach out. I'd love to hear from you!
            </p>
            <a href={`mailto:${EMAIL}`} className="mt-8 inline-block rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground transition hover:bg-primary-glow">Say hello</a>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 transition hover:text-primary"><Mail size={16} className="shrink-0 text-primary" /><span className="break-all">{EMAIL}</span></a>
              <a href="tel:+916379895728" className="inline-flex items-center gap-2 transition hover:text-primary"><Phone size={16} className="shrink-0 text-primary" />+91 63798 95728</a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-primary"><Github size={16} className="shrink-0 text-primary" />GitHub</a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-primary"><Linkedin size={16} className="shrink-0 text-primary" />LinkedIn</a>
            </div>
          </Reveal>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Sobhikadevi S · Designed & built with care</footer>
    </div>
  );
}
