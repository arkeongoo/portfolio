import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Anchor, Button, Card, Chip, Container, Divider, Icon, cn } from "./ui.jsx";
import { profile, projects, skills, experience, testimonials, socials } from "../data/portfolio.js";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const easeOut = [0.16, 1, 0.3, 1];

function Reveal({ children, delay = 0, className }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={reduce ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, eyebrow, title, desc, children }) {
  return (
    <section id={id} className="py-14 sm:py-18">
      <Container>
        <Reveal>
          <header className="mb-8 sm:mb-10">
            {eyebrow ? (
              <p className="text-xs font-semibold tracking-[0.22em] text-zinc-500">{eyebrow}</p>
            ) : null}
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
              {title}
            </h2>
            {desc ? <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-600">{desc}</p> : null}
          </header>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <Background />
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* Background: subtle, Google-like clean */
function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10">
      <div className="absolute left-1/2 top-[-220px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-blue-400/18 blur-3xl" />
      <div className="absolute right-[-180px] top-[240px] h-[520px] w-[520px] rounded-full bg-emerald-400/14 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_50%_-200px,rgba(0,0,0,0.06),transparent)]" />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <a href="#top" className="inline-flex items-center gap-2 font-extrabold tracking-tight">
          <span className="grid size-8 place-items-center rounded-xl bg-zinc-900 text-white">
            {initials(profile.name)}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-semibold text-zinc-600 hover:text-zinc-900"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button as="a" variant="ghost" href={`mailto:${profile.email}`} className="hidden sm:inline-flex">
            <Icon name="mail" />
            Email
          </Button>
          <Button as="a" variant="soft" href="#contact">
            Contact <Icon name="arrow" />
          </Button>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="pt-10 sm:pt-14">
      <Container>
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_10%_15%,rgba(59,130,246,0.14),transparent)]" />
          <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_90%_15%,rgba(16,185,129,0.10),transparent)]" />

          <div className="relative grid gap-8 p-6 sm:p-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <Reveal>
                <div className="flex flex-wrap items-center gap-2">
                  <Chip>Open to work</Chip>
                  <Chip className="text-zinc-600">React · Tailwind · Vite</Chip>
                  <Chip className="text-zinc-600">{profile.location}</Chip>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
                  {profile.role}
                  <span className="mt-2 block text-zinc-700">{profile.tagline}</span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600 sm:text-base">
                  {profile.summary}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-7 flex flex-wrap items-center gap-2">
                  <Button as="a" href="#projects" variant="primary">
                    View Projects <Icon name="arrow" />
                  </Button>
                  <Button as="a" href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost">
                    GitHub <Icon name="link" />
                  </Button>
                  <Button as="a" href={profile.links.resume} variant="subtle">
                    Resume <Icon name="arrow" />
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-md">
                  {profile.highlights.map((h) => (
                    <MiniStat key={h.label} label={h.label} value={h.value} />
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.08} className="md:justify-self-end">
              <ProfileCard />
            </Reveal>
          </div>
        </Card>
      </Container>
    </section>
  );
}

function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: easeOut }}
      className="w-full"
    >
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="grid size-12 place-items-center rounded-2xl bg-zinc-900 text-white">
            {initials(profile.name)}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-zinc-900">{profile.name}</div>
            <div className="truncate text-xs text-zinc-500">{profile.email}</div>
          </div>
        </div>

        <Divider className="my-5" />

        <div className="grid gap-3 text-sm">
          <Row label="Primary" value="UI Engineering" />
          <Row label="Secondary" value="Performance" />
          <Row label="Also" value="Accessibility" />
        </div>

        <Divider className="my-5" />

        <div className="flex flex-wrap gap-2">
          <Chip className="text-zinc-600">Clean UI</Chip>
          <Chip className="text-zinc-600">Reusable</Chip>
          <Chip className="text-zinc-600">Fast</Chip>
        </div>
      </Card>
    </motion.div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-zinc-500">{label}</span>
      <span className="font-semibold text-zinc-800">{value}</span>
    </div>
  );
}

function About() {
  return (
    <Section
      id="about"
      eyebrow="INTRO"
      title="About"
      desc="짧고 명확하게 — 어떤 문제를 어떤 방식으로 해결하는지."
    >
      <div className="grid gap-4 md:grid-cols-3">
        <Reveal className="md:col-span-2">
          <Card className="p-6">
            <h3 className="text-base font-semibold text-zinc-900">Summary</h3>
            <p className="mt-3 text-sm leading-7 text-zinc-600">{profile.summary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Component design", "Design systems", "DX & tooling", "Perf tuning"].map((x) => (
                <Chip key={x} className="text-zinc-600">
                  {x}
                </Chip>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="p-6">
            <h3 className="text-base font-semibold text-zinc-900">Links</h3>
            <div className="mt-3 grid gap-2 text-sm">
              <Anchor href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </Anchor>
              <Anchor href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </Anchor>
              <Anchor href={profile.links.blog} target="_blank" rel="noreferrer">
                Blog
              </Anchor>
            </div>

            <Divider className="my-5" />

            <p className="text-xs font-semibold tracking-wide text-zinc-500">NOW</p>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              포트폴리오를 채용용으로 다듬고, 프로젝트 스토리텔링을 강화하는 중.
            </p>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Featured", "React", "TypeScript", "Tailwind"];

  const items = useMemo(() => {
    if (filter === "All") return projects;
    if (filter === "Featured") return projects.filter((p) => p.featured);
    return projects.filter((p) => p.stack.includes(filter));
  }, [filter]);

  return (
    <Section
      id="projects"
      eyebrow="WORK"
      title="Projects"
      desc="문제-해결-성과를 읽기 쉽게. 더미데이터는 src/data/portfolio.js에서 교체."
    >
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              type="button"
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition",
                "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                filter === f && "border-zinc-300 bg-zinc-900 text-white hover:bg-zinc-800"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {items.map((p, idx) => (
          <Reveal key={p.title} delay={Math.min(0.06 * idx, 0.18)}>
            <motion.article
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2, ease: easeOut }}
            >
              <Card className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">{p.title}</h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">
                      {p.period}
                    </p>
                  </div>
                  {p.featured ? <Chip>Featured</Chip> : null}
                </div>

                <p className="mt-3 text-sm leading-7 text-zinc-600">{p.description}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Chip key={s} className="text-zinc-600">
                      {s}
                    </Chip>
                  ))}
                </div>

                <Divider className="my-5" />

                <ul className="grid gap-2 text-sm text-zinc-600">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-2">
                      <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-zinc-300" />
                      <span className="leading-6">{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.links.demo ? (
                    <Button as="a" href={p.links.demo} target="_blank" rel="noreferrer" variant="soft">
                      Live <Icon name="arrow" />
                    </Button>
                  ) : null}
                  {p.links.github ? (
                    <Button as="a" href={p.links.github} target="_blank" rel="noreferrer" variant="ghost">
                      GitHub <Icon name="link" />
                    </Button>
                  ) : null}
                </div>
              </Card>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="STACK"
      title="Skills"
      desc="자신 있는 순서로 정리하고, 실제로 써 본 것 위주로."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((s, idx) => (
          <Reveal key={s.group} delay={Math.min(0.06 * idx, 0.18)}>
            <Card className="p-6">
              <h3 className="text-base font-semibold text-zinc-900">{s.group}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.items.map((i) => (
                  <Chip key={i} className="text-zinc-600">
                    {i}
                  </Chip>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="CAREER"
      title="Experience"
      desc="역할/임팩트를 짧게. 수치는 가능하면 구체적으로."
    >
      <div className="grid gap-4">
        {experience.map((e, idx) => (
          <Reveal key={`${e.company}-${e.period}`} delay={Math.min(0.06 * idx, 0.18)}>
            <Card className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-zinc-900">
                    {e.role} · <span className="text-zinc-700">{e.company}</span>
                  </h3>
                  <p className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">{e.period}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {e.tech.map((t) => (
                    <Chip key={t} className="text-zinc-600">
                      {t}
                    </Chip>
                  ))}
                </div>
              </div>

              <Divider className="my-5" />

              <ul className="grid gap-2 text-sm text-zinc-600">
                {e.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-zinc-300" />
                    <span className="leading-6">{b}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="PEOPLE"
      title="Testimonials"
      desc="없으면 섹션 제거해도 무방."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((t, idx) => (
          <Reveal key={t.name} delay={Math.min(0.06 * idx, 0.18)}>
            <Card className="p-6">
              <p className="text-sm leading-7 text-zinc-700">“{t.quote}”</p>
              <Divider className="my-5" />
              <div className="text-sm font-semibold text-zinc-900">
                {t.name} <span className="text-zinc-500">· {t.role}</span>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="CONTACT"
      title="Let’s work together"
      desc="메일 + 링크만으로도 충분. 폼 전송은 별도 서비스 필요."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Reveal>
          <Card className="p-6">
            <h3 className="text-base font-semibold text-zinc-900">Email</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">
              가장 빠르게 확인 가능한 연락처를 넣으세요.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button as="a" href={`mailto:${profile.email}`} variant="soft">
                {profile.email} <Icon name="mail" />
              </Button>
              <Button as="a" href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost">
                GitHub <Icon name="link" />
              </Button>
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.06}>
          <Card className="p-6">
            <h3 className="text-base font-semibold text-zinc-900">Message</h3>
            <form
              className="mt-4 grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                alert("데모 폼입니다. 실제 전송은 EmailJS/폼 서비스/백엔드가 필요합니다.");
              }}
            >
              <Input placeholder="Name" required />
              <Input placeholder="Email" type="email" required />
              <Textarea placeholder="Message" rows={5} required />
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs text-zinc-500">Tip: 폼 대신 mailto 템플릿도 충분합니다.</p>
                <Button type="submit" variant="primary">
                  Send <Icon name="arrow" />
                </Button>
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-zinc-200/70 bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-4 py-10">
        <div className="text-sm font-semibold text-zinc-600">
          © {new Date().getFullYear()} {profile.name}
        </div>
        <div className="flex flex-wrap gap-4 text-sm font-semibold text-zinc-600">
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-zinc-900">
              {s.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

/* small helpers */
function MiniStat({ label, value }) {
  return (
    <Card className="p-4">
      <div className="text-lg font-semibold text-zinc-900">{value}</div>
      <div className="mt-1 text-xs font-semibold tracking-wide text-zinc-500">{label}</div>
    </Card>
  );
}

function Input(props) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900",
        "placeholder:text-zinc-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
      )}
    />
  );
}

function Textarea(props) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900",
        "placeholder:text-zinc-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-200"
      )}
    />
  );
}

function initials(name) {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "YN";
  const a = parts[0]?.[0] || "";
  const b = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
  return (a + b).toUpperCase();
}
