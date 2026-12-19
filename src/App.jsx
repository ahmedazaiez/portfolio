import { useEffect, useState } from "react";
import {
  profile,
  contact,
  projects,
  projectFilters,
  skills,
  experience,
  education,
  languages,
  certificates,
} from "./data.js";
import Section from "./components/Section.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme);
    else root.removeAttribute("data-theme");
    try {
      if (theme) localStorage.setItem("theme", theme);
    } catch {
      /* storage can be blocked; the toggle still works for this visit */
    }
  }, [theme]);

  const systemDark =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = theme ? theme === "dark" : systemDark;
  return { isDark, toggle: () => setTheme(isDark ? "light" : "dark") };
}

export default function App() {
  const { isDark, toggle } = useTheme();

  return (
    <>
      <nav className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">
            {profile.name}
          </a>
          <ul>
            <li><a href="#work">Work</a></li>
            <li><a href="#experience">Experience</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
            <li>
              <button type="button" className="theme" onClick={toggle} aria-pressed={isDark}>
                {isDark ? "Light" : "Dark"}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      <main id="top" className="wrap">
        <Hero profile={profile} />

        <Section id="about" label="About" title="Engineer first, product minded">
          <div className="about">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="work" label="Selected work" title="Projects">
          <Projects projects={projects} filters={projectFilters} />
        </Section>

        <Section id="experience" label="Experience" title="Where I've worked">
          <Experience experience={experience} />
        </Section>

        <Section id="skills" label="Toolbox" title="Skills">
          <Skills skills={skills} />
        </Section>

        <Section id="education" label="Education" title="Education, languages and courses">
          <div className="edu-grid">
            <div>
              <ul className="edu-list">
                {education.map((e) => (
                  <li key={e.school}>
                    <p className="mono">{e.dates}</p>
                    <h3>{e.school}</h3>
                    <p>{e.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="side-lists">
              <div>
                <h3>Languages</h3>
                <ul className="plain">
                  {languages.map((l) => (
                    <li key={l.name}>
                      <strong>{l.name}</strong> <span>{l.level}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Certificates</h3>
                <ul className="plain">
                  {certificates.map((c) => (
                    <li key={c.title}>
                      <strong>{c.issuer}</strong> <span>{c.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <Contact contact={contact} />
      </main>

      <footer className="wrap mono">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </footer>
    </>
  );
}
