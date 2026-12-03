
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content";
import useTypewriter from "../hooks/useTypewriter";

function ProfilePhoto() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative mx-auto h-64 w-64 sm:h-80 sm:w-80">
      <div className="ring-spin absolute -inset-3 rounded-full border border-dashed border-cyan/40" />
      <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-neon via-cyan to-alert opacity-70 blur-md" />
      <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/20 bg-charcoal">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center font-display text-6xl font-bold text-neon">
            HD
          </div>
        ) : (
          <img
            src={profile.photo}
            alt="Harish Dange"
            className="h-full w-full object-cover"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="home" className="mx-auto flex min-h-screen max-w-6xl items-center px-5 pb-16 pt-32 sm:px-8">
      <div className="grid w-full items-center gap-14 lg:grid-cols-[1.25fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 lg:order-1"
        >
          <p className="font-mono text-sm text-cyan">Hi, I'm</p>
          <h1 className="mt-2 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
          <p className="mt-5 h-9 font-mono text-xl text-neon sm:text-2xl" aria-live="off">
            {typed}
            <span className="caret ml-0.5 inline-block w-[2px] bg-neon align-middle">&nbsp;</span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{profile.tagline}</p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowDown size={18} />
            </a>
            <a href={profile.resume} download className="btn-ghost">
              <Download size={18} /> Download Resume
            </a>
          </div>

          <div className="mt-9 flex gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Harish Dange on LinkedIn"
              className="glass rounded-xl p-3 text-slate-200 transition hover:border-cyan/60 hover:text-cyan"
            >
              <Linkedin size={22} />
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Harish Dange on GitHub"
              className="glass rounded-xl p-3 text-slate-200 transition hover:border-neon/60 hover:text-neon"
            >
              <Github size={22} />
            </a>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
target="_blank"
rel="noopener noreferrer"
              aria-label="Email Harish Dange"
              title={profile.email}
              className="glass rounded-xl p-3 text-slate-200 transition hover:border-alert/60 hover:text-alert"
            >
              <Mail size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="order-1 lg:order-2"
        >
          <ProfilePhoto />
        </motion.div>
      </div>
    </section>
  );
}
