import { Briefcase } from "lucide-react";
import Section from "./Section";
import { experience } from "../data/content";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="space-y-5">
        {experience.map((e) => (
          <div key={e.company} className="glass flex gap-5 rounded-2xl p-6">
            <span className="h-fit rounded-xl border border-cyan/30 bg-cyan/10 p-3 text-cyan">
              <Briefcase size={22} />
            </span>
            <div>
              <h3 className="text-xl font-semibold">{e.position}</h3>
              <p className="text-neon">{e.company}</p>
              <p className="mt-1 font-mono text-sm text-slate-400">{e.duration}</p>
              <p className="mt-3 text-slate-300">{e.text}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
