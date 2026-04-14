export default function Contact() {
  const links = [
    { label: "Email", value: "chetnajain04@gmail.com", href: "mailto:chetnajain04@gmail.com", icon: "✉" },
    { label: "LinkedIn", value: "linkedin.com/in/chetnajain04", href: "https://linkedin.com/in/chetnajain04", icon: "in" },
    { label: "GitHub", value: "github.com/cjain04", href: "https://github.com/cjain04", icon: "gh" },
  ];

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-blue-400 font-mono text-sm tracking-widest uppercase mb-3">Let&apos;s Connect</p>
        <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto">Open to full-stack and frontend engineering roles. Always happy to talk about modern web, AI, or interesting problems.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {links.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
              className="bg-slate-800 hover:bg-slate-700 rounded-2xl p-6 transition-colors group">
              <div className="text-3xl mb-3 font-bold text-blue-400">{link.icon}</div>
              <div className="text-slate-400 text-xs uppercase tracking-widest mb-1">{link.label}</div>
              <div className="text-white text-sm font-medium group-hover:text-blue-400 transition-colors break-all">{link.value}</div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
