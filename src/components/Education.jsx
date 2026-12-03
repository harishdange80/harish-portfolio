import { Award, GraduationCap } from "lucide-react";
import Section from "./Section";
import { certifications, education } from "../data/content";

export default function Education() {
  return (
    <Section id="education" title="Education and certifications">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          {education.map((e) => (
            <div key={e.title} className="glass flex gap-4 rounded-2xl p-5">
              <GraduationCap className="mt-1 shrink-0 text-neon" size={22} />
              <div>
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-sm text-slate-400">{e.place}</p>
                {e.period && <p className="mt-1 font-mono text-sm text-cyan">{e.period}</p>}
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {certifications.map((c) => (
            <div key={c.title} className="glass glass-hover flex gap-4 rounded-2xl p-5">
              <Award className="mt-1 shrink-0 text-alert" size={22} />
              <div>
                <h3 className="font-semibold">{c.title}</h3>
                <p className="text-sm text-slate-400">{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
