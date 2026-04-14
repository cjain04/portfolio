const education = [
  {
    degree: "PhD in Artificial Intelligence",
    school: "University of the Cumberlands",
    location: "Williamsburg, KY (Remote)",
    period: "2025 – Present",
    status: "In Progress",
    courses: ["Data Science & Big Data Analytics (ITS-836)", "Analytical Methods for Machine Learning (PhDAI-731)"],
    color: "blue",
  },
  {
    degree: "Master of Engineering, Software Engineering",
    school: "University of Maryland, College Park",
    location: "College Park, MD",
    period: "2021 – 2022",
    status: "Completed",
    courses: [],
    color: "purple",
  },
  {
    degree: "Master of Technology, Data Science",
    school: "IIIT Bangalore",
    location: "Bengaluru, India",
    period: "2016 – 2018",
    status: "Completed",
    courses: ["Specialization: Computer Vision"],
    color: "purple",
  },
  {
    degree: "Bachelor of Technology, Computer Science",
    school: "NIT Bhopal",
    location: "Bhopal, India",
    period: "2011 – 2015",
    status: "Completed",
    courses: [],
    color: "green",
  },
];

const colorMap: Record<string, { border: string; badge: string; course: string }> = {
  blue: { border: "border-blue-200", badge: "bg-blue-100 text-blue-700", course: "text-blue-400" },
  purple: { border: "border-purple-200", badge: "bg-purple-100 text-purple-700", course: "text-purple-400" },
  green: { border: "border-green-200", badge: "bg-green-100 text-green-700", course: "text-green-400" },
};

export default function Education() {
  return (
    <section id="education" className="py-24 bg-slate-900 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-3">Academic Background</p>
          <h2 className="text-4xl font-bold text-white">Education</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => {
            const colors = colorMap[edu.color];
            return (
              <div key={edu.degree} className={`bg-slate-800 rounded-2xl p-6 border ${colors.border} hover:shadow-lg hover:shadow-blue-900/20 transition-shadow`}>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${colors.badge}`}>{edu.status}</span>
                  <span className="text-slate-400 text-xs font-mono">{edu.period}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1 leading-snug">{edu.degree}</h3>
                <p className="text-blue-400 font-medium text-sm mb-1">{edu.school}</p>
                <p className="text-slate-500 text-xs mb-4">{edu.location}</p>
                {edu.courses.length > 0 && (
                  <div className="border-t border-slate-700 pt-4">
                    <p className="text-slate-400 text-xs uppercase tracking-widest mb-2 font-semibold">
                      {edu.status === "In Progress" ? "Current Courses" : "Focus Area"}
                    </p>
                    <ul className="space-y-1">
                      {edu.courses.map((course) => (
                        <li key={course} className={`text-sm flex gap-2 items-start ${colors.course}`}>
                          <span className="mt-1.5 flex-shrink-0">›</span>{course}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
