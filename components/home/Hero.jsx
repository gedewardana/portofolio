import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between pt-12 md:pt-20 gap-8">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-teal-400" aria-hidden="true" />
          Terbuka untuk Peluang Kerja &amp; Proyek
        </div>
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Halo, Saya <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
              Gede Wardana
            </span>
          </h1>
          <p className="text-sm sm:text-base font-mono text-teal-300/90">
            Web Developer &middot; Office Productivity &middot; IT Support
          </p>
        </div>
        <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto md:mx-0 leading-relaxed">
          Mengembangkan aplikasi web modern dengan Next.js, mengolah data serta dokumen kerja secara rapi di Microsoft Office &amp; Google Workspace, dan menangani instalasi Windows serta Office 365 siap pakai.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
          <a
            href="#projects"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-teal-500 text-slate-950 font-semibold hover:bg-teal-400 transition-all flex items-center justify-center gap-2"
          >
            Lihat Proyek <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all text-center font-medium"
          >
            Hubungi Saya
          </a>
        </div>
        <div className="flex items-center justify-center md:justify-start gap-4 pt-2 text-slate-400">
          <a
            href="https://github.com/gedewardana"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-teal-400 transition-colors"
          >
            <GithubIcon size={22} />
          </a>
          <a href="#contact" aria-label="Email" className="hover:text-teal-400 transition-colors">
            <Mail size={22} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center md:justify-end">
        <div className="relative w-60 sm:w-72 aspect-[3/4] rounded-2xl overflow-hidden border border-slate-700/80 ring-1 ring-teal-500/20 bg-slate-900 shadow-2xl">
          <Image
            src="/foto4x6.jpg"
            alt="Foto Profil Gede Wardana"
            fill
            sizes="(max-width: 640px) 240px, 288px"
            className="object-cover object-top"
            preload
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/60 to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}