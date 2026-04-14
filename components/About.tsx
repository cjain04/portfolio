import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
          <div className="flex justify-center">
            <div className="relative w-72 h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-blue-100">
              <Image src="/CJPic.JPG" alt="Chetna Jain" fill className="object-cover object-top" priority />
            </div>
          </div>
          <div>
            <p className="text-blue-600 font-mono text-sm tracking-widest uppercase mb-3">About Me</p>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">Engineer by training,<br />builder by passion.</h2>
            <div className="space-y-4 text-slate-600 text-lg leading-relaxed">
              <p>I&apos;m a Full Stack Software Engineer with 8+ years of experience building scalable web applications and data platforms across fintech, edtech, and enterprise software.</p>
              <p>At PayPal, I&apos;ve contributed to compliance infrastructure that processes billions of records daily — earning recognition on a CTO Excellence Award-winning platform. I specialize in bridging backend rigor with modern, user-facing web experiences.</p>
              <p>I&apos;m currently pursuing a PhD in Artificial Intelligence at the University of the Cumberlands, with completed training in Agentic AI and Retrieval-Augmented Generation (RAG).</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "8+", label: "Years of Experience" },
            { number: "3", label: "Degrees in CS / Engineering" },
            { number: "PhD", label: "AI Candidate, Cumberland" },
            { number: "∞", label: "Curiosity for What's Next" },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-100">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
