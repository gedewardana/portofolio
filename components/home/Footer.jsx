import { cacheLife } from "next/cache";

export default async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="border-t border-slate-800/80 py-8 text-center text-slate-500 text-sm">
      <p>© {new Date().getFullYear()} Gede Wardana. Built with Next.js &amp; Tailwind CSS.</p>
    </footer>
  );
}