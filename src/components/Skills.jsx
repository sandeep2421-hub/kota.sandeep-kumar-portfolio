import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { TECHNICAL_SKILLS, TECH_STACK } from '../data/portfolioData';

function TechIcon({ name, color }) {
  const cls = 'w-14 h-14 md:w-16 md:h-16';
  switch (name) {
    case 'Java 17':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M22 44c6 2.5 16 2.5 22 0M25 50c4.5 1.8 11.5 1.8 16 0" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M28 36c-3-4 2-6 1-11-1-3-3-5-1-8M36 35c-2.5-3.5 2-5.5 1-10" stroke="#ef4444" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M18 39h24c2 0 4 1.5 4 3.5S44 46 42 46" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <text x="32" y="21" textAnchor="middle" fill={color} fontSize="10" fontWeight="800" fontFamily="monospace">17</text>
        </svg>
      );
    case 'Spring Boot':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <polygon points="32,8 53,20 53,44 32,56 11,44 11,20" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <line x1="32" y1="18" x2="32" y2="33" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M23.5 24.5a11 11 0 1 0 17 0" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'Raw JDBC':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <ellipse cx="32" cy="18" rx="18" ry="6.5" stroke={color} strokeWidth="2.8" />
          <path d="M14 18v14c0 3.6 8 6.5 18 6.5s18-2.9 18-6.5V18" stroke={color} strokeWidth="2.8" />
          <path d="M14 32v14c0 3.6 8 6.5 18 6.5s18-2.9 18-6.5V32" stroke={color} strokeWidth="2.8" />
          <path d="M26 26l4 4-4 4M38 26l-4 4 4 4" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Python':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path
            d="M31.8 10c-9.5 0-8.9 4.1-8.9 4.1v6h9.2v2H19.4S12 21.4 12 31.3c0 9.8 5.7 9.5 5.7 9.5h3.4v-5.1s-.2-5.7 5.6-5.7h9.5s5.3.1 5.3-5.2V16.1S42.9 10 31.8 10Zm-5.2 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8Z"
            fill={color}
          />
          <path
            d="M32.2 54c9.5 0 8.9-4.1 8.9-4.1v-6h-9.2v-2h12.7s7.4.7 7.4-9.2c0-9.8-5.7-9.5-5.7-9.5h-3.4v5.1s.2 5.7-5.6 5.7h-9.5s-5.3-.1-5.3 5.2v8.7S21.1 54 32.2 54Zm5.2-3.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8Z"
            fill="#ffd43b"
          />
        </svg>
      );
    case 'FastAPI':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="32" r="23" fill={color} />
          <path d="M34 15 21 34.5h9.5l-2 14.5L43 29.5h-9.5l.5-14.5Z" fill="#ffffff" />
        </svg>
      );
    case 'MySQL':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <ellipse cx="32" cy="16" rx="18" ry="6" stroke={color} strokeWidth="2.8" />
          <path d="M14 16v15c0 3.3 8 6 18 6s18-2.7 18-6V16" stroke={color} strokeWidth="2.8" />
          <path d="M14 31v15c0 3.3 8 6 18 6s18-2.7 18-6V31" stroke={color} strokeWidth="2.8" />
          <circle cx="23" cy="24" r="2" fill={color} />
          <circle cx="23" cy="39" r="2" fill={color} />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="14" y="26" width="8" height="7" rx="1" fill={color} />
          <rect x="24" y="26" width="8" height="7" rx="1" fill={color} />
          <rect x="34" y="26" width="8" height="7" rx="1" fill={color} />
          <rect x="24" y="17" width="8" height="7" rx="1" fill={color} />
          <rect x="34" y="17" width="8" height="7" rx="1" fill={color} />
          <path d="M10 35h40c1 8-6 16-20 16S11 45 10 35Z" stroke={color} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M50 35c3-2 6-1 6-1-1 3-3 5-6 5" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="14" y="14" width="36" height="36" rx="6" transform="rotate(45 32 32)" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="2.8" />
          <circle cx="27" cy="24" r="3.5" fill={color} />
          <circle cx="38" cy="32" r="3.5" fill={color} />
          <circle cx="27" cy="40" r="3.5" fill={color} />
          <path d="M27 27.5v9M29.5 26.5l6 3.5" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'Linux':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <rect x="10" y="14" width="44" height="36" rx="6" stroke={color} strokeWidth="2.8" />
          <path d="M20 26l7 6-7 6M31 38h13" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'XGBoost':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="14" r="4.5" stroke={color} strokeWidth="2.6" />
          <circle cx="18" cy="32" r="4.5" stroke={color} strokeWidth="2.6" />
          <circle cx="46" cy="32" r="4.5" stroke={color} strokeWidth="2.6" />
          <circle cx="12" cy="49" r="3.5" fill={color} />
          <circle cx="25" cy="49" r="3.5" fill={color} />
          <circle cx="39" cy="49" r="3.5" fill={color} />
          <circle cx="52" cy="49" r="3.5" fill={color} />
          <path d="M29 17.5L21 28.5M35 17.5l8 11M16 36l-3 9.5M20 36l3.5 9.5M44 36l-3.5 9.5M48 36l3 9.5" stroke={color} strokeWidth="2.2" />
        </svg>
      );
    case 'Next.js':
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <circle cx="32" cy="32" r="22" stroke={color} strokeWidth="2.8" />
          <path d="M23 43V21l22 28" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="41" y1="21" x2="41" y2="33" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'Recharts':
    default:
      return (
        <svg viewBox="0 0 64 64" className={cls} fill="none">
          <path d="M12 50h40M12 50V14" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
          <rect x="19" y="34" width="6" height="16" rx="1.5" fill={color} fillOpacity="0.65" />
          <rect x="29" y="24" width="6" height="26" rx="1.5" fill={color} fillOpacity="0.85" />
          <rect x="39" y="16" width="6" height="34" rx="1.5" fill={color} />
          <path d="M18 32l11-11 13-6" stroke="#ff2a3b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.from('.skills-heading', { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }).from(
        '.matrix-item',
        {
          y: 25,
          x: -10,
          opacity: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'back.out(1.4)',
        },
        '-=0.2'
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative z-10 py-28 px-6 md:px-12 lg:px-20 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Technical Skills */}
        <div className="skills-heading mb-12 flex flex-col items-center text-center">
          <p className="text-[#a31515] text-xs sm:text-sm font-bold uppercase tracking-[0.22em] mb-2">
            What I Work With
          </p>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight">
            TECHNICAL SKILLS.
          </h2>
          <div className="w-20 h-1.5 bg-[#a31515] rounded-full mt-4 mx-auto" />
        </div>

        <div className="red-halo max-w-6xl mx-auto">
          <div className="grid-blur grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-7 relative z-[1]">
            {TECHNICAL_SKILLS.map((skill) => (
              <div
                key={skill.title}
                className="matrix-item glass glass-grid-card rounded-3xl p-6 md:p-7 flex items-center justify-between gap-4"
              >
                <div>
                  <h3 className="text-lg md:text-2xl font-bold text-white mb-1">{skill.title}</h3>
                  <p className="text-xs sm:text-sm uppercase tracking-wider text-gray-500 font-semibold">
                    {skill.stack}
                  </p>
                </div>
                <span className="glass-chip px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shrink-0">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* My Tech Stack */}
        <div className="mt-24 max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col items-center text-center">
            <p className="text-[#a31515] text-xs sm:text-sm font-bold uppercase tracking-[0.22em] mb-2">
              Languages &amp; Tools
            </p>
            <h3 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight">
              MY TECH STACK.
            </h3>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {TECH_STACK.map((item) => (
              <div
                key={item.name}
                className="matrix-item group glass glass-grid-card w-[132px] h-[190px] md:w-[148px] md:h-[216px] xl:w-[152px] xl:h-[224px] rounded-3xl flex flex-col items-center justify-center gap-5 p-4"
              >
                <div
                  className="transition-transform duration-300 group-hover:scale-110"
                  style={{ filter: `drop-shadow(0 0 10px ${item.glow})` }}
                >
                  <TechIcon name={item.name} color={item.color} />
                </div>
                <span className="text-xs md:text-sm font-semibold text-gray-400 group-hover:text-white tracking-wide transition-colors">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
