import { CONTACT_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 glass-bar w-full text-white py-14 px-6 md:px-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left */}
        <div className="text-center md:text-left">
          <a href="/" className="text-2xl font-black uppercase tracking-tight inline-block mb-1">
            <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">S</span>
            <span>ANDEEP.</span>
          </a>
          <p className="text-[11px] font-mono tracking-widest uppercase text-gray-400">
            Backend &amp; Distributed Systems Engineer
          </p>
        </div>

        {/* Center */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-chip px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform"
          >
            GitHub
          </a>
          <a
            href={CONTACT_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-chip px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform"
          >
            LinkedIn
          </a>
          <a
            href={CONTACT_INFO.resumeUrl}
            download={CONTACT_INFO.resumeFilename}
            className="glass-chip px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform"
          >
            Resume
          </a>
        </div>

        {/* Right */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex flex-wrap justify-center gap-5 text-xs uppercase tracking-widest font-bold text-gray-400">
            <a href="#about" className="hover:text-red-500 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-red-500 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-red-500 transition-colors">
              Projects
            </a>
            <a href="#services" className="hover:text-red-500 transition-colors">
              What I Do
            </a>
            <a href="#contact" className="hover:text-red-500 transition-colors">
              Contact
            </a>
          </div>
          <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500">
            © {year} Kota Sandeep Kumar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
