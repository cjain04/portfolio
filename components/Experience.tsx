const experiences = [
  {
    company: "PayPal",
    role: "Software Engineer",
    period: "Feb 2023 – Present",
    location: "San Jose, CA",
    highlights: [
      "Batch processing SME — scanning infrastructure processing 5.9 GB daily across 62 indexes",
      "CTO Excellence Award-winning platform: Drop Zone, fingerprint regeneration, MultiFP (19% match rate improvement)",
      "Test automation framework: coverage from 30% to 96%, pipeline validation from 2-3 days to same-day",
      "OTEL metrics and Datadog dashboards for real-time service health tracking",
    ],
    tags: ["Java", "Spring Batch", "RESTful APIs", "Datadog", "Docker", "GCP"],
    accent: "blue",
  },
  {
    company: "PayPal",
    role: "Software Engineer Intern",
    period: "Jun 2022 – Aug 2022",
    location: "San Jose, CA",
    highlights: [
      "Built full-stack Functional Test Management app using ReactJS and Node.js",
      "Search, Create, Duplicate, Modify test cases with SSO login and GitHub integration",
      "Collaborated with UI/UX designers (Figma) and Quality Engineers",
    ],
    tags: ["ReactJS", "Node.js", "Figma", "GCP", "GitHub API"],
    accent: "blue",
  },
  {
    company: "MathWorks",
    role: "Software Engineer",
    period: "Mar 2019 – Jan 2021",
    location: "Bengaluru, India",
    highlights: [
      "Lead developer of SVG edit tool (Block Icon Editor) for Simulink block icons",
      "Key UI features: layering, preview, quick access bar, toolstrip",
      "Code refactoring, production bug fixes, comprehensive unit testing",
    ],
    tags: ["JavaScript", "HTML", "CSS", "MATLAB", "C++", "Dojo"],
    accent: "purple",
  },
  {
    company: "MathWorks",
    role: "Associate Software Engineer",
    period: "Jul 2015 – Mar 2019",
    location: "Bengaluru, India",
    highlights: [
      "Automated sentiment analysis tool improving process efficiency by 75%",
    ],
    tags: ["Java", "Spring", "AngularJS", "D3.js", "Bootstrap"],
    accent: "green",
  },
];

const accentMap: Record<string, { dot: string; tag: string; period: string }> =
  {
    blue: {
      dot: "bg-blue-600",
      tag: "bg-blue-50 text-blue-700",
      period: "text-blue-600",
    },
    purple: {
      dot: "bg-purple-500",
      tag: "bg-purple-50 text-purple-700",
      period: "text-purple-600",
    },
    green: {
      dot: "bg-green-500",
      tag: "bg-green-50 text-green-700",
      period: "text-green-600",
    },
  };

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-3">
            Where I&apos;ve Worked
          </p>
          <h2 className="text-4xl font-bold text-slate-800">Experience</h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 md:left-1/2" />
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const colors = accentMap[exp.accent];
              const isLeft = index % 2 === 0;
              return (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="relative flex items-start gap-8 md:gap-0"
                >
                  <div
                    className={`absolute left-4 w-3 h-3 ${colors.dot} border-2 border-white shadow rounded-full md:left-1/2 md:-translate-x-1.5 mt-2 z-10`}
                  />
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-12" : "md:pl-12 md:ml-auto"}`}
                  >
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-800">
                            {exp.role}
                          </h3>
                          <p className="text-slate-500 font-medium">
                            {exp.company} · {exp.location}
                          </p>
                        </div>
                        <span
                          className={`text-sm font-mono font-semibold ${colors.period} whitespace-nowrap`}
                        >
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((point, i) => (
                          <li
                            key={i}
                            className="text-slate-600 text-sm leading-relaxed flex gap-2"
                          >
                            <span className="text-slate-300 mt-1 flex-shrink-0">
                              ›
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`px-2 py-0.5 rounded text-xs font-mono font-medium ${colors.tag}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
