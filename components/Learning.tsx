const entries = [
  {
    type: "Course",
    title: "Data Science & Big Data Analytics (ITS-836-M30)",
    source: "University of the Cumberlands – PhD in AI · Spring 2026",
    date: "2026",
    myTake: "This course reshaped how I think about scale. Exploring MapReduce, distributed file systems, NoSQL databases, and stream computing engines showed me that real-time decision making at massive scale is disciplined architecture. Highly relevant to my work building scalable batch infrastructure at PayPal.",
    link: "",
    tags: ["Big Data", "MapReduce", "NoSQL", "Distributed Systems", "Stream Computing", "Data Science"],
  },
  {
    type: "Course",
    title: "Analytical Methods for Machine Learning (PhDAI-731-B01)",
    source: "University of the Cumberlands – PhD in AI · Spring 2026",
    date: "2026",
    myTake: "This course filled a gap I always felt as a practitioner. Working through linear algebra, probability theory, multivariate calculus, and optimization algorithms gave me the vocabulary to reason about why models behave the way they do. It directly strengthened my ability to design and evaluate AI features, including the RAG-based search I am building into my research portal.",
    link: "",
    tags: ["Machine Learning", "Linear Algebra", "Probability", "Optimization", "Calculus", "AI"],
  },
  {
    type: "Tool",
    title: "Building with Next.js App Router",
    source: "Next.js Official Docs",
    date: "2025",
    myTake: "The shift from Pages Router to App Router fundamentally changes how you think about data fetching — Server Components made me rethink which logic belongs on the server vs. client.",
    link: "",
    tags: ["Next.js", "React", "Server Components"],
  },
];

const typeStyles: Record<string, string> = {
  Course: "bg-purple-100 text-purple-700",
  Tool: "bg-slate-100 text-slate-700",
  Article: "bg-blue-100 text-blue-700",
  Paper: "bg-green-100 text-green-700",
  Book: "bg-amber-100 text-amber-700",
  Video: "bg-red-100 text-red-700",
};

export default function Learning() {
  return (
    <section id="learning" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-3">Always Growing</p>
          <h2 className="text-4xl font-bold text-slate-800">Continuous Learning</h2>
          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Articles, courses, papers, and tools that shaped how I think — along with my honest take on each one.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {entries.map((entry, index) => (
            <div key={index} className="flex flex-col border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-shadow bg-slate-50 group">
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeStyles[entry.type] ?? "bg-slate-100 text-slate-600"}`}>{entry.type}</span>
                <span className="text-slate-400 text-xs font-mono">{entry.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors leading-snug">
                {entry.link ? <a href={entry.link} target="_blank" rel="noopener noreferrer">{entry.title} ↗</a> : entry.title}
              </h3>
              <p className="text-slate-400 text-xs font-medium mb-4">{entry.source}</p>
              <div className="flex-1 bg-white rounded-xl p-4 mb-4">
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-widest mb-2">My Take</p>
                <p className="text-slate-600 text-sm leading-relaxed">{entry.myTake}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 bg-slate-200 text-slate-500 text-xs rounded font-mono">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
