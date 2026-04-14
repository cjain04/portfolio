const skillGroups = [
  { category: "Frontend & Web", color: "blue", skills: ["React", "Next.js", "TypeScript", "JavaScript", "TailwindCSS", "HTML5", "CSS3", "GraphQL"] },
  { category: "Backend & APIs", color: "purple", skills: ["Node.js", "Java", "Spring Framework", "Python", "RESTful APIs", "Spring Batch"] },
  { category: "AI & Data", color: "green", skills: ["Agentic AI", "RAG", "Elasticsearch", "MongoDB", "PostgreSQL", "MySQL", "D3.js"] },
  { category: "DevOps & Cloud", color: "orange", skills: ["GCP", "Docker", "Kubernetes", "Vercel", "Git", "Datadog", "Apache Kafka"] },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700",
  purple: "bg-purple-100 text-purple-700",
  green: "bg-green-100 text-green-700",
  orange: "bg-orange-100 text-orange-700",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-3">What I Work With</p>
          <h2 className="text-4xl font-bold text-slate-800">Skills & Technologies</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {skillGroups.map((group) => (
            <div key={group.category} className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-700 mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className={`px-3 py-1 rounded-full text-sm font-medium ${colorMap[group.color]}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
