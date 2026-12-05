import { Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";

const CONTACT_EMAIL = {
  to: "igedewardanakusuma916@gmail.com",
  subject: "Penawaran Proyek / Kerja Sama",
  body: "Halo, saya tertarik untuk berdiskusi mengenai proyek atau kerja sama.",
};

/** Build a Gmail web compose URL with prefilled recipient, subject, and body. */
function buildGmailComposeUrl({ to, subject, body }) {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to,
    su: subject,
    body,
  });

  return `https://mail.google.com/mail/?${params.toString()}`;
}

export default function Contact() {
  const gmailUrl = buildGmailComposeUrl(CONTACT_EMAIL);

  return (
    <section id="contact" className="scroll-mt-24 space-y-6">
      <SectionHeading number="05" title="Kontak" />
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-xl font-semibold text-white">Mari Bekerja Sama</h3>
          <p className="text-slate-400 text-sm max-w-xl">
            Tertarik membuat website, membutuhkan bantuan pengolahan data/dokumen Office, atau setup Windows &amp; Office 365? Silakan hubungi saya.
          </p>
          <p className="text-xs font-mono text-teal-400/90 pt-1">{CONTACT_EMAIL.to}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0">
          <a
            href={gmailUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-lg bg-teal-500 text-slate-950 font-semibold hover:bg-teal-400 transition-all flex items-center justify-center gap-2"
          >
            <Mail size={18} aria-hidden="true" /> Kirim Email
          </a>
        </div>
      </div>
    </section>
  );
}