import { useState } from "react";

function ContactForm({ email, endpoint }) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const from = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!endpoint) {
      // No form service configured: open the visitor's email app with the message filled in.
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${from}`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${endpoint}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: from, message, _gotcha: data.get("_gotcha") || "" }),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-card" role="status">
        <h3>Message sent</h3>
        <p>Thanks for reaching out. I'll reply by email.</p>
        <button type="button" className="btn ghost-dark" onClick={() => setStatus("idle")}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <label htmlFor="cf-name">Name</label>
      <input id="cf-name" name="name" type="text" autoComplete="name" required />

      <label htmlFor="cf-email">Email</label>
      <input id="cf-email" name="email" type="email" autoComplete="email" required />

      <label htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" rows="5" required />

      <input type="text" name="_gotcha" tabIndex="-1" autoComplete="off" className="hp" aria-hidden="true" />

      <button type="submit" className="btn solid-accent" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      {status === "error" && (
        <p className="form-error" role="alert">
          The message didn't send. Try again, or email me at {email}.
        </p>
      )}
    </form>
  );
}

export default function Contact({ contact }) {
  return (
    <section id="contact" className="contact">
      <div className="contact-copy">
        <span className="mono">Get in touch</span>
        <h2>Let's build something.</h2>
        <p>
          I'm open to full stack roles with C# .NET and React, and to projects that bring computer
          vision or AI into real products.
        </p>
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
      </div>
      <ContactForm email={contact.email} endpoint={contact.formEndpoint} />
    </section>
  );
}
