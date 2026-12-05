import { CircleCheck, FileSpreadsheet, Globe, MonitorCog } from "lucide-react";
import SectionHeading from "./SectionHeading";

const serviceItems = [
  {
    title: "Pengembangan Aplikasi Web",
    description: "Membangun website modern, responsif, dan terstruktur dari antarmuka hingga database.",
    icon: Globe,
    highlights: [
      "Website profil, landing page, & web app",
      "Sistem administrasi & PPDB berbasis MySQL",
      "Optimasi tampilan mobile & desktop",
    ],
  },
  {
    title: "Administrasi Data & Dokumen",
    description: "Pengelolaan data dan penyusunan dokumen kerja yang rapi, akurat, dan kolaboratif.",
    icon: FileSpreadsheet,
    highlights: [
      "Olah data, formula, & rekap di Excel / Google Sheets",
      "Penyusunan & formatting dokumen Word / Google Docs",
      "Kolaborasi file berbasis cloud & pelaporan terstruktur",
    ],
  },
  {
    title: "Instalasi Windows & Office 365",
    description: "Penyiapan sistem operasi dan paket produktivitas kantor agar perangkat siap digunakan.",
    icon: MonitorCog,
    highlights: [
      "Clean install Windows 10/11 & pengaturan partisi",
      "Instalasi & konfigurasi Microsoft Office 365",
      "Pemasangan driver, software kerja, & pengecekan sistem",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 space-y-6">
      <SectionHeading
        number="03"
        title="Layanan & Kapabilitas"
        subtitle="Kombinasi pengembangan web, pengelolaan dokumen perkantoran, dan dukungan sistem IT."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {serviceItems.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between hover:border-teal-500/40 transition-all"
            >
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-lg bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </div>
              </div>
              <ul className="mt-6 pt-4 border-t border-slate-800/80 space-y-2.5">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CircleCheck size={16} className="text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
