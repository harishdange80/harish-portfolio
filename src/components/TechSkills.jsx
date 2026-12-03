import { motion } from "framer-motion";
import Section from "./Section";
import { techSkills } from "../data/content";

export default function TechSkills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-5 md:grid-cols-2">
        {techSkills.map((g, i) => (
          <motion.div
            key={g.group}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-cyan">{g.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {g.items.map((item) => (
                <span key={item} className="chip transition hover:border-neon/50 hover:text-neon">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
