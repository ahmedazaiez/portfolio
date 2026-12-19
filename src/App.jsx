import { useEffect, useState } from "react";
import { profile, contact, projects, skills, experience, education } from "./data.js";
import Section from "./components/Section.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Contact, { hasContact } from "./components/Contact.jsx";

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
  const toggle = () => setTheme(isDark ? "light" : "dark");
  return { isDark, toggle };
}

export default function App() {
  const { isDark, toggle } = useTheme();

  return (
    <div className="wrap">
      <nav>
        <span className="name">{profile.name}</span>
        <ul>
          <li><a href="#work">Work</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#path">Path</a></li>
          <li><a href="#education">Education</a></li>
          {hasContact(contact) && <li><a href="#contact">Contact</a></li>}
          <li>
            <button type="button" className="theme" onClick={toggle} aria-pressed={isDark}>
              {isDark ? "Light" : "Dark"}
            </button>
          </li>
        </ul>
      </nav>

      <Hero profile={profile} />

      <Section id="about" label="Profile" title="About" className="about">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Section>

      <Section id="work" label="Selected work" title="Projects">
        <Projects projects={projects} />
      </Section>

      <Section id="skills" label="Toolbox" title="Skills">
        <Skills skills={skills} />
      </Section>

      <Section id="path" label="Experience" title="Path">
        <Experience experience={experience} />
      </Section>

      <Section id="education" label="Education" title="Degree" className="edu">
        <p className="deg">{education.degree}</p>
        <p>{education.track}</p>
        <p className="mono">{education.school}</p>
      </Section>

      <Contact contact={contact} />

      <footer className="mono">
        {profile.name} · {profile.location}
      </footer>
    </div>
  );
}
