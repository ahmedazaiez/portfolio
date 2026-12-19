import Section from "./Section.jsx";

export function hasContact(contact) {
  return Boolean(contact.email || contact.github || contact.linkedin);
}

export default function Contact({ contact }) {
  if (!hasContact(contact)) return null;
  return (
    <Section id="contact" label="Get in touch" title="Contact">
      <div className="links">
        {contact.github && (
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {contact.linkedin && (
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        )}
        {contact.email && (
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        )}
      </div>
    </Section>
  );
}
