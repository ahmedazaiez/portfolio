export default function Contact({ contact }) {
  return (
    <section id="contact" className="contact">
      <span className="mono">Get in touch</span>
      <h2>Let's build something.</h2>
      <p>I'm open to full stack roles with C# .NET and React, and to projects that bring computer vision or AI into real products.</p>
      <div className="contact-links">
        {contact.email && (
          <a className="btn solid" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        )}
        {contact.linkedin && (
          <a className="btn ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        )}
        {contact.github && (
          <a className="btn ghost" href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
      </div>
    </section>
  );
}
