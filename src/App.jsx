import { useEffect, useRef, useState } from 'react';
import { profile, skills, projects, education, languages, t } from './data.js';

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const els = ref.current?.querySelectorAll('.reveal') ?? [];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}

export default function App() {
  const [lang, setLang] = useState('fr');
  const [copied, setCopied] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const rootRef = useReveal();
  const tr = t[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [lang]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const navItems = [
    ['about', tr.nav.about],
    ['skills', tr.nav.skills],
    ['projects', tr.nav.projects],
    ['education', tr.nav.education],
    ['contact', tr.nav.contact],
  ];

  return (
    <div ref={rootRef} className="mx-auto max-w-6xl px-5">
      {/* Header */}
      <header className="sticky top-0 z-50 -mx-5 border-b border-white/10 bg-ink/80 px-5 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between py-4">
          <a href="#top" className="text-lg font-extrabold tracking-tight">
            Charaf<span className="text-accent">.</span>Essaadi
          </a>
          <nav className="hidden gap-6 text-sm font-medium text-slate-300 md:flex">
            {navItems.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="transition hover:text-accent">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex overflow-hidden rounded-full border border-white/20 text-sm font-semibold">
            {['fr', 'en'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-3 py-1.5 uppercase transition ${
                  lang === l ? 'bg-accent text-ink' : 'text-slate-300 hover:text-white'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="reveal py-20 text-center md:py-28">
        <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
          {tr.badge}
        </span>
        <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-6xl">{profile.name}</h1>
        <p className="mt-3 bg-gradient-to-r from-accent to-accent2 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
          {tr.role}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{tr.heroText}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <a href="#projects" className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-sky-300">
            {tr.viewProjects}
          </a>
          <a href={profile.cv} download className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            {tr.downloadCv}
          </a>
          <a href="#contact" className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            {tr.contactMe}
          </a>
        </div>
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
          {tr.stats.map((s) => (
            <div key={s.label} className="rounded-2xl border border-white/10 bg-panel/60 px-4 py-5">
              <div className="text-3xl font-extrabold text-accent">{s.value}</div>
              <div className="mt-1 text-sm text-slate-300">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="reveal scroll-mt-24 py-14">
        <h2 className="text-3xl font-extrabold">{tr.aboutTitle}</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{tr.aboutText}</p>
        <h3 className="mt-8 text-xl font-bold">{tr.languagesTitle}</h3>
        <ul className="mt-3 flex flex-wrap gap-3">
          {languages.map((l) => (
            <li key={l.name.en} className="rounded-full border border-white/15 bg-panel/60 px-4 py-2 text-sm">
              <strong>{l.name[lang]}</strong> : {l.level[lang]}
            </li>
          ))}
        </ul>
      </section>

      {/* Skills */}
      <section id="skills" className="reveal scroll-mt-24 py-14">
        <h2 className="text-3xl font-extrabold">{tr.skillsTitle}</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group.en} className="rounded-2xl border border-white/10 bg-panel/60 p-5">
              <h3 className="font-bold text-accent">{g.group[lang]}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="reveal scroll-mt-24 py-14">
        <h2 className="text-3xl font-extrabold">{tr.projectsTitle}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-panel/60 transition duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-2xl hover:shadow-sky-500/10"
            >
              <img src={p.image} alt={p.title} className="aspect-[16/10] w-full object-cover" loading="lazy" />
              <div className="p-5">
                <h3 className="text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.description[lang]}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.map((tech) => (
                    <li key={tech} className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex gap-4 text-sm font-semibold">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      {tr.demo} ↗
                    </a>
                  )}
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                    {tr.code} ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section id="education" className="reveal scroll-mt-24 py-14">
        <h2 className="text-3xl font-extrabold">{tr.educationTitle}</h2>
        <div className="relative mt-8 space-y-8 border-l-2 border-accent/30 pl-8">
          {education.map((e) => (
            <div key={e.school} className="relative">
              <span className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-ink bg-accent" />
              <div className="text-sm font-semibold uppercase tracking-wide text-accent">{e.period}</div>
              <h3 className="mt-1 text-xl font-bold">{e.degree[lang]}</h3>
              <div className="font-medium text-slate-300">{e.school}</div>
              {e.detail[lang] && <p className="mt-1 max-w-2xl text-slate-400">{e.detail[lang]}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="reveal scroll-mt-24 py-14 text-center">
        <h2 className="text-3xl font-extrabold">{tr.contactTitle}</h2>
        <p className="mt-3 text-slate-300">{tr.contactText}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={`mailto:${profile.email}`} className="rounded-full bg-accent px-6 py-3 font-semibold text-ink transition hover:bg-sky-300">
            {profile.email}
          </a>
          <button onClick={copyEmail} className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            {copied ? tr.emailCopied : tr.copyEmail}
          </button>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 font-semibold transition hover:border-accent hover:text-accent">
            GitHub
          </a>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {profile.name} — {tr.role} · Safi, Maroc
      </footer>

      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 rounded-full bg-accent px-4 py-3 font-bold text-ink shadow-lg transition hover:bg-sky-300"
        >
          ↑
        </button>
      )}
    </div>
  );
}
