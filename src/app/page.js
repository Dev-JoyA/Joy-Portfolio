import Effects from "@/components/Effects";
import RegistrationDemo from "@/components/RegistrationDemo";
import Rosette from "@/components/Rosette";
import {
  profile,
  projects,
  earlierProjects,
  openSource,
  experience,
  education,
  skills,
} from "@/content";

const nav = [
  { label: "Work", href: "#work" },
  { label: "Open source", href: "#open-source" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function Links({ links = [], subject }) {
  if (!links.length) return null;
  return (
    <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <a
          key={link.href}
          className="link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
          <span className="sr-only"> ({subject}, opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}

function Points({ items }) {
  if (!items.length) return null;
  return (
    <ul className="mt-4 max-w-[68ch] list-disc space-y-2 pl-5 marker:text-teal">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="text-3xl font-semibold leading-tight text-teal sm:text-4xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <Effects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-20 focus:bg-paper focus:p-3"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-rule bg-paper">
        <div className="page flex min-h-[64px] items-center justify-between gap-6">
          <a href="#main" className="text-lg font-semibold" style={{ fontStretch: "112%" }}>
            {profile.name}
          </a>
          <nav aria-label="Main" className="flex items-center gap-7">
            <ul className="hidden gap-7 md:flex">
              {nav.map((item) => (
                <li key={item.href}>
                  <a className="py-3 font-medium hover:text-teal hover:underline hover:underline-offset-4" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a className="py-3 font-semibold text-teal underline underline-offset-4" href={profile.cv} download>
              Download CV
            </a>
          </nav>
        </div>
        <nav aria-label="Sections" className="page md:hidden">
          <ul className="-mt-2 flex justify-between text-[0.9375rem]">
            {nav.filter((item) => item.href !== "#open-source").map((item) => (
              <li key={item.href}>
                <a className="block py-2.5 font-medium" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">
        <section className="spotlight" data-spotlight>
          <Rosette
            seed={24}
            className="seal pointer-events-none absolute -right-[18rem] top-1/2 -z-10 w-[46rem] -translate-y-1/2 text-teal opacity-[0.13] sm:opacity-25 lg:-right-64 lg:opacity-60 xl:-right-28 xl:w-[40rem]"
          />
          <div className="hero-text page pb-14 pt-14 sm:pb-20 sm:pt-24">
          <h1 className="max-w-[17ch] text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.02em] sm:text-6xl lg:text-7xl">
            {profile.headline}
          </h1>
          <p className="mt-7 max-w-[60ch] text-lg text-muted sm:text-xl sm:leading-relaxed">
            {profile.intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a className="button bg-teal text-paper hover:bg-teal-bright hover:shadow-[0_8px_30px_-6px_rgb(45_212_191/0.6)]" href={`mailto:${profile.email}`}>
              Email me
            </a>
            <a
              className="button border-2 border-teal text-teal hover:bg-tint"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              See my GitHub
            </a>
          </div>
          <p className="mt-5 text-muted">{profile.availability}</p>
          </div>
        </section>

        <RegistrationDemo />

        <section id="work" className="page pt-20 sm:pt-28">
          <SectionTitle>Work</SectionTitle>
          <div className="mt-8">
            {projects.map((project) => (
              <article
                key={project.name}
                className="reveal row grid gap-x-12 gap-y-4 border-t border-rule py-9 lg:grid-cols-[20rem_1fr]"
              >
                <div>
                  <h3 className="text-xl font-semibold leading-snug">{project.name}</h3>
                  <p className="mt-2 text-muted">{project.context}</p>
                </div>
                <div>
                  <p className="max-w-[68ch] text-lg">{project.summary}</p>
                  <Points items={project.points} />
                  <p className="mt-4 max-w-[68ch] text-muted">Tools: {project.stack}</p>
                  <Links links={project.links} subject={project.name} />
                </div>
              </article>
            ))}
          </div>

          <div className="reveal border-t border-rule pt-9">
            <h3 className="text-xl font-semibold">Earlier team projects</h3>
            <div className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-3">
              {earlierProjects.map((project) => (
                <div key={project.name}>
                  <h4 className="font-semibold">{project.name}</h4>
                  <p className="mt-1 text-muted">{project.text}</p>
                  <Links links={project.links} subject={project.name} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="open-source" className="page pt-20 sm:pt-28">
          <SectionTitle>Open source</SectionTitle>
          <div className="reveal mt-8 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {openSource.map((item) => (
              <div key={item.name}>
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="mt-2 max-w-[60ch]">{item.text}</p>
                <Links links={item.links} subject={item.name} />
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="page pt-20 sm:pt-28">
          <SectionTitle>Experience</SectionTitle>
          <div className="mt-8">
            {experience.map((job) => (
              <article
                key={job.company}
                className="reveal row grid gap-x-12 border-t border-rule py-9 lg:grid-cols-[20rem_1fr]"
              >
                <div>
                  <h3 className="text-xl font-semibold leading-snug">{job.role}</h3>
                  <p className="mt-1 font-medium text-teal">{job.company}</p>
                  <p className="text-muted">{job.dates}</p>
                </div>
                <div className="lg:-mt-4">
                  <Points items={job.points} />
                </div>
              </article>
            ))}
          </div>
          <div className="reveal grid gap-x-12 gap-y-5 border-t border-rule pt-9 lg:grid-cols-[20rem_1fr]">
            <h3 className="text-xl font-semibold">Education and certification</h3>
            <ul className="grid gap-x-12 gap-y-5 sm:grid-cols-2">
              {education.map((item) => (
                <li key={item.name}>
                  <p className="font-semibold">{item.name}</p>
                  <p>{item.text}</p>
                  {item.dates && <p className="text-muted">{item.dates}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="skills" className="page py-20 sm:py-28">
          <SectionTitle>Skills</SectionTitle>
          <dl className="reveal mt-8 grid gap-x-16 gap-y-7 md:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name}>
                <dt className="font-semibold">{skill.name}</dt>
                <dd className="mt-1 max-w-[60ch] text-muted">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contact" className="relative overflow-hidden bg-night text-ink">
        <Rosette
          seed={26}
          className="pointer-events-none absolute -right-40 top-1/2 w-[40rem] -translate-y-1/2 text-teal/30 max-md:hidden"
        />
        <div className="page relative py-16 sm:py-24">
          <h2 className="max-w-[20ch] text-3xl font-semibold leading-tight sm:text-5xl sm:leading-[1.1]">
            Hiring a backend engineer? Let’s talk.
          </h2>
          <p className="mt-8">
            <a
              className="break-words text-xl font-semibold underline decoration-teal/60 decoration-2 underline-offset-8 hover:decoration-teal sm:text-2xl"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
          </p>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-medium [&_a:hover]:decoration-teal [&_a]:underline [&_a]:decoration-teal/60 [&_a]:underline-offset-4">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
            </li>
            <li>
              <a href={profile.cv} download>Download CV</a>
            </li>
          </ul>
          <p className="mt-8 text-muted">{profile.availability}</p>
        </div>
      </footer>
    </>
  );
}
