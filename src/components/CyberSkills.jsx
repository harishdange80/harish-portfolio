import { motion } from "framer-motion";
import Section from "./Section";
import { cyberSkills } from "../data/content";

export default function CyberSkills() {
  return (
    <Section
      id="cybersecurity"
      title="Cybersecurity"
      intro="The areas I'm studying and practising as I work towards a career in security operations. These are learning areas, not claims of professional experience."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cyberSkills.map(({ icon: Icon, title, text }, i) => (
          <motion.article
            key={title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (i % 3) * 0.08, duration: 0.5 }}
            className="glass glass-hover group rounded-2xl p-6"
          >
            <div className="flex items-start justify-between">
              <span className="rounded-xl border border-neon/30 bg-neon/10 p-3 text-neon transition group-hover:bg-neon/20">
                <Icon size={22} />
              </span>
            </div>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{text}</p>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

