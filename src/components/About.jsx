import { motion } from "framer-motion";
import Section from "./Section";
import { aboutText, aboutFocus, profile } from "../data/content";

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-5 text-lg leading-relaxed text-slate-300">
          {aboutText.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <p className="pt-3 text-base">
            Email:{" "}
            <a
              href={`mailto:${profile.email}`}
              className="text-neon hover:underline"
            >
              {profile.email}
            </a>
          </p>
        </div>

        <div className="grid gap-4">
          {aboutFocus.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass glass-hover flex gap-4 rounded-2xl p-5"
            >
              <Icon className="mt-1 shrink-0 text-neon" size={24} />
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-slate-400">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}