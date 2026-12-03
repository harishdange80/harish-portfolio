import { motion } from "framer-motion";
import { Github } from "lucide-react";
import Section from "./Section";
import { projects } from "../data/content";

export default function Projects() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass glass-hover flex flex-col rounded-2xl p-7"
          >
            <h3 className="text-xl font-semibold leading-snug">{p.title}</h3>
            <p className="mt-2 font-mono text-sm text-neon">Role: {p.role}</p>

            <ul className="mt-5 space-y-2 text-slate-300">
              {p.features.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost mt-7 self-start !px-4 !py-2 text-sm"
              >
                <Github size={16} /> View on GitHub
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
