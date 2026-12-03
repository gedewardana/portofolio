import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

const projects = [
  {
    title: "Sistem Sekolah",
    description: "Aplikasi web penerimaan murid baru SMP 5 Narmada.",
    tech: ["Next.js", "Tailwind CSS", "MySQL"],
    github: "https://github.com/gedewardana/smp5narmada",
    demo: "https://smp5narmada.vercel.app/",
  },
  {
    title: "Web Calculator",
    description: "Web kalkulator dengan design yang modern dan responsif",
    tech: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/gedewardana/Kalkulator",
    demo: "https://calculator-git-main-master19.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
        <span className="text-teal-400 font-mono">03.</span> Proyek Unggulan
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((proj, idx) => {
          const isExternalDemo = proj.demo && proj.demo !== "#";
          return (
            <div
              key={idx}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-teal-500/50 transition-all group"
            >
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-teal-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {proj.description}
                </p>
              </div>
              <div className="pt-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {proj.tech.map((t) => (
                    <span key={t} className="text-xs font-mono text-teal-400">
                      #{t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-2 border-t border-slate-800">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`GitHub ${proj.title}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <GithubIcon size={18} />
                  </a>
                  <a
                    href={proj.demo}
                    target={isExternalDemo ? "_blank" : undefined}
                    rel={isExternalDemo ? "noreferrer" : undefined}
                    aria-label={`Demo ${proj.title}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    <ExternalLink size={18} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}