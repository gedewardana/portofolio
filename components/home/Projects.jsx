import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GithubIcon } from "./SocialIcons";

const projects = [
  {
    category: "Full-Stack Web",
    title: "Sistem Sekolah",
    description: "Aplikasi web penerimaan murid baru SMP 5 Narmada dengan pengelolaan data berbasis MySQL.",
    tech: ["Next.js", "Tailwind CSS", "MySQL"],
    github: "https://github.com/gedewardana/smp5narmada",
    demo: "https://smp5narmada.vercel.app/",
  },
  {
    category: "Frontend App",
    title: "Web Calculator",
    description: "Web kalkulator dengan desain modern, responsif, dan nyaman digunakan di berbagai ukuran layar.",
    tech: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/gedewardana/Kalkulator",
    demo: "https://calculator-git-main-master19.vercel.app/",
  },
  {
    category: "Frontend App",
    title: "Web Musik Downloader",
    description: "Web musik downloader dengan desain modern, responsif, dan nyaman digunakan di berbagai ukuran layar.",
    tech: ["Next.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/gedewardana/music_downloader",
    demo: "https://vercel.com/master19/music_downloader",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 space-y-6">
      <SectionHeading
        number="04"
        title="Proyek Unggulan"
        subtitle="Beberapa karya aplikasi web yang telah saya bangun dan publikasikan."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((proj) => {
          const isExternalDemo = proj.demo && proj.demo !== "#";
          return (
            <article
              key={proj.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-teal-500/50 transition-all group"
            >
              <div className="space-y-3">
                <span className="inline-block text-xs font-mono uppercase tracking-wider text-teal-400">
                  {proj.category}
                </span>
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
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-slate-800/80 text-teal-300 border border-slate-700/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-5 pt-3 border-t border-slate-800">
                  <a
                    href={proj.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub ${proj.title}`}
                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    <GithubIcon size={17} />
                    <span>Source Code</span>
                  </a>
                  <a
                    href={proj.demo}
                    target={isExternalDemo ? "_blank" : undefined}
                    rel={isExternalDemo ? "noopener noreferrer" : undefined}
                    aria-label={`Demo ${proj.title}`}
                    className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-teal-400 transition-colors"
                  >
                    <ExternalLink size={17} aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}