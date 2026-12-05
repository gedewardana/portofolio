import { Code2, FileSpreadsheet, MonitorCog, Wrench } from "lucide-react";
import SectionHeading from "./SectionHeading";

const skillCategories = [
  {
    title: "Web Development & Database",
    summary: "Pembangunan antarmuka web modern dan pengelolaan basis data relasional.",
    icon: Code2,
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "JavaScript (ES6+)", "MySQL"],
  },
  {
    title: "Office & Google Workspace",
    summary: "Pengolahan data spreadsheet, formula, dan penyusunan dokumen kerja terstruktur.",
    icon: FileSpreadsheet,
    skills: ["Microsoft Excel", "Microsoft Word", "Google Sheets", "Google Docs"],
  },
  {
    title: "IT Support & Sistem",
    summary: "Penyiapan sistem operasi, paket perkantoran, dan konfigurasi perangkat kerja.",
    icon: MonitorCog,
    skills: [
      "Instalasi Windows 10/11",
      "Instalasi Office 365",
      "Setup Driver & Software",
      "Troubleshooting Dasar",
    ],
  },
  {
    title: "Developer Tools & Workflow",
    summary: "Perangkat bantu pengembangan, manajemen database, dan deployment.",
    icon: Wrench,
    skills: ["VS Code", "GitHub", "Navicat", "Postman", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <SectionHeading
        number="02"
        title="Keahlian & Teknologi"
        subtitle="Keterampilan teknis di bidang web development, produktivitas perkantoran, dan dukungan sistem."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center shrink-0">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{cat.title}</h3>
                  <p className="text-slate-400 text-sm mt-1">{cat.summary}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-slate-800/90 text-slate-200 rounded-md text-sm font-medium border border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}