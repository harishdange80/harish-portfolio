import { motion } from "framer-motion";

export default function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mb-12 max-w-2xl"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-neon to-cyan" />
        {intro && <p className="mt-5 text-slate-400">{intro}</p>}
      </motion.div>
      {children}
    </section>
  );
}
