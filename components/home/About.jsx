import SectionHeading from "./SectionHeading";

const profileHighlights = [
  { label: "Pengembangan Web", value: "Next.js, React, MySQL" },
  { label: "Office & Cloud", value: "Excel, Word, Google Docs & Sheets" },
  { label: "IT Support", value: "Instalasi Windows & Office 365" },
  { label: "Ketersediaan", value: "Siap Kerja / Freelance" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 space-y-6">
      <SectionHeading number="01" title="Tentang Saya" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900/60 border border-slate-800/80 rounded-xl p-6 sm:p-8 space-y-4">
          <p className="text-slate-300 leading-relaxed">
            Saya adalah pengembang web dan tenaga teknis IT yang berfokus pada pembuatan antarmuka web modern dengan perhatian tinggi pada efisiensi kode, performa, dan <em>user experience</em>.
          </p>
          <p className="text-slate-300 leading-relaxed">
            Selain pengembangan aplikasi web, saya terbiasa menangani pekerjaan administrasi serta pengolahan data menggunakan <strong>Microsoft Office (Excel &amp; Word)</strong> dan <strong>Google Workspace (Google Docs &amp; Google Sheets)</strong>, serta melakukan penyiapan sistem kerja mulai dari <strong>instalasi Windows</strong> hingga <strong>instalasi dan konfigurasi Office 365</strong>.
          </p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-mono uppercase tracking-wider text-teal-400">
            Ringkasan Profil
          </h3>
          <dl className="space-y-3 text-sm">
            {profileHighlights.map((item) => (
              <div key={item.label} className="border-b border-slate-800/80 pb-2.5 last:border-b-0 last:pb-0">
                <dt className="text-slate-500">{item.label}</dt>
                <dd className="text-slate-200 font-medium mt-0.5">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}