const skillCategories = [
  {
    title: "Full Stack",
    skills: ["React", "Next.js", "Tailwind CSS", "TypeScript", "JavaScript (ES6+)"],
  },
  {
    title: "Database",
    skills: ["MySQL"],
  },
  {
    title: "Tools & Workflow",
    skills: ["Navicat", "GitHub", "Vercel", "VS Code", "Postman"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 space-y-6">
      <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
        <span className="text-teal-400 font-mono">02.</span> Keahlian & Teknologi
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-700 transition-all"
          >
            <h3 className="text-lg font-semibold text-teal-400 mb-4">{cat.title}</h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-sm font-medium border border-slate-700/50"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}