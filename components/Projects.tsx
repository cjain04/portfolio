const projects = [
  {
    title: "Nexus Research Portal",
    description: "A university research discovery platform built with Next.js, Storyblok CMS, and GraphQL. Features AI-powered natural language search using RAG — ask 'Show me AI papers on healthcare from 2024' and get cited answers. Faculty profiles, research publications, and events managed via headless CMS with SSG, ISR, and SSR rendering strategies.",
    tags: ["Next.js", "Storyblok", "GraphQL", "TailwindCSS", "AI/RAG", "Vercel", "WCAG"],
    liveUrl: "#",
    githubUrl: "https://github.com/cjain04/nexus-research-portal",
    status: "In Progress",
    highlights: [
      "Headless CMS — content managed in Storyblok, fetched via GraphQL",
      "SSG + ISR + SSR — all 3 rendering strategies demonstrated",
      "AI natural language search powered by RAG pipeline",
      "WCAG 2.1 AA accessible, deployed on Vercel Edge",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-3">What I&apos;ve Built</p>
          <h2 className="text-4xl font-bold text-slate-800">Projects</h2>
          <p className="text-slate-500 mt-4 max-w-xl mx-auto">Focused on building real, production-quality projects using the modern web stack.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-shadow group bg-white">
              {project.status && (
                <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full mb-4">{project.status}</span>
              )}
              <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors">{project.title}</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">{project.description}</p>
              <ul className="space-y-1 mb-6">
                {project.highlights.map((point) => (
                  <li key={point} className="text-slate-500 text-sm flex gap-2">
                    <span className="text-blue-400 flex-shrink-0">›</span>{point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-mono">{tag}</span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.liveUrl} className="text-blue-600 hover:text-blue-800 font-medium text-sm">Live Demo →</a>
                <a href={project.githubUrl} className="text-slate-500 hover:text-slate-800 font-medium text-sm">GitHub ↗</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
