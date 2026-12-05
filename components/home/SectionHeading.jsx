/** Consistent numbered heading block used across home page sections. */
export default function SectionHeading({ number, title, subtitle }) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
        <span className="text-teal-400 font-mono">{number}.</span> {title}
      </h2>
      {subtitle && <p className="text-slate-400 text-sm sm:text-base max-w-2xl">{subtitle}</p>}
    </div>
  );
}
