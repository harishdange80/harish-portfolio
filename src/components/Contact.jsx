import { useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import Section from "./Section";
import { profile } from "../data/content";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 transition focus:border-neon/60 focus:outline-none";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (FORMSPREE_ID) {
      setStatus("sending");
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error("failed");
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } catch {
        setStatus("error");
      }
    } else {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
    }
  };

  return (
    <Section
      id="contact"
      title="Get in touch"
      intro="Have an opportunity, a question or feedback? Send me a message."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
            { icon: Linkedin, label: "LinkedIn", value: "harish-dange", href: profile.linkedin, ext: true },
            { icon: Github, label: "GitHub", value: "harishdange80", href: profile.github, ext: true },
          ].map(({ icon: Icon, label, value, href, ext }) => (
            <a
              key={label}
              href={href}
              {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
            >
              <Icon className="text-neon" size={22} />
              <div className="min-w-0">
                <p className="text-sm text-slate-400">{label}</p>
                <p className="truncate font-medium text-white">{value}</p>
              </div>
            </a>
          ))}
        </div>

        <form onSubmit={onSubmit} className="glass space-y-4 rounded-2xl p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-sm text-slate-300">Name</label>
              <input id="name" name="name" required value={form.name} onChange={onChange} className={inputCls} placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={onChange} className={inputCls} placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">Message</label>
            <textarea id="message" name="message" rows={5} required value={form.message} onChange={onChange} className={inputCls} placeholder="How can I help?" />
          </div>
          <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
            <Send size={18} /> {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-6 text-sm">
            {status === "sent" && (
              <span className="text-neon">
                {FORMSPREE_ID ? "Message sent. Thank you, I'll get back to you soon." : "Your email app should open with the message ready to send."}
              </span>
            )}
            {status === "error" && (
              <span className="text-alert">Something went wrong. Please email me directly instead.</span>
            )}
          </p>
        </form>
      </div>
    </Section>
  );
}
