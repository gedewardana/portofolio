export default function About() {
  return (
    <section id="about" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
        <span className="text-teal-400 font-mono">01.</span> Tentang Saya
      </h2>
      <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-6 sm:p-8 space-y-4">
        <p className="text-slate-300 leading-relaxed">
          Saya adalah pengembang perangkat lunak yang berfokus pada pembangunan antarmuka web yang bersih dan backend yang tangguh. Memiliki latar belakang pendidikan komputer serta ketertarikan tinggi pada efisiensi kode, performa web, dan <em>user experience</em>.
        </p>
        <p className="text-slate-300 leading-relaxed">
          Saat ini aktif membangun proyek berbasis web, mempelajari teknologi modern terkini, serta siap untuk berkontribusi secara profesional dalam tim pengembangan produk.
        </p>
      </div>
    </section>
  );
}