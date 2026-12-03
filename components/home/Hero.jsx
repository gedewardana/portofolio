import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between pt-12 md:pt-20 gap-8">
      <div className="flex-1 space-y-6 text-center md:text-left">
        <div className="inline-block px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-400 text-sm font-medium">
          Ready for New Opportunities
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Halo, Saya <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent">
            Web Developer
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-xl">
          Berfokus pada pengembangan aplikasi web modern, responsif, dan berkinerja tinggi menggunakan ekosistem JavaScript & Next.js.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
          <a
            href="#projects"
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-teal-500 text-slate-950 font-semibold hover:bg-teal-400 transition-all flex items-center justify-center gap-2"
          >
            Lihat Proyek <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-all text-center font-medium"
          >
            Hubungi Saya
          </a>
        </div>
        <div className="flex items-center justify-center md:justify-start gap-4 pt-4 text-slate-400">
          <a href="#" aria-label="GitHub" className="hover:text-teal-400 transition-colors">
            <GithubIcon size={22} />
          </a>
          {/* <a href="#" aria-label="LinkedIn" className="hover:text-teal-400 transition-colors">
            <LinkedinIcon size={22} />
          </a> */}
          <a href="#contact" aria-label="Email" className="hover:text-teal-400 transition-colors">
            <Mail size={22} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="flex-1 flex justify-center">
        <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-slate-800 bg-slate-900 shadow-2xl">
          <Image
            src="/foto4x6.jpg"
            alt="Foto Profil"
            fill
            sizes="(max-width: 640px) 256px, 320px"
            className="object-cover object-top"
            preload
          />
        </div>
      </div>
    </section>
  );
}