export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-500 py-6 text-center text-sm px-6">
      <p>© {new Date().getFullYear()} Chetna Jain · Built with{" "}
        <span className="text-blue-400">Next.js</span> &{" "}
        <span className="text-blue-400">TailwindCSS</span> · Deployed on{" "}
        <span className="text-blue-400">Vercel</span>
      </p>
    </footer>
  );
}
