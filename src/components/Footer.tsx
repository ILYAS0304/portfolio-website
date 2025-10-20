const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950/80">
    <div className="section-container flex flex-col gap-4 py-10 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Alex Johnson. Crafted with care in Brooklyn.</p>
      <div className="flex gap-6">
        <a
          href="https://dribbble.com"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-primary-300"
        >
          Dribbble
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-primary-300"
        >
          GitHub
        </a>
        <a
          href="https://www.linkedin.com"
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-primary-300"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
