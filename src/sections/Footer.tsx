export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-black text-white relative">
      {/* Top border line (hard cut from white to black) */}
      <div className="h-px bg-white/20" />

      <div className="px-4 md:px-8 py-16 md:py-20">
        {/* Link columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16 md:mb-24">
          {/* Projects column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-white/60">
              Projects
            </h3>
            <ul className="space-y-3">
              <li>
                <button
                  onClick={() => scrollTo('featured')}
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide"
                >
                  Aurora Groove
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('featured')}
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide"
                >
                  City Chronicles
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('projects')}
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide"
                >
                  Golden Hour
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('projects')}
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide"
                >
                  View All
                </button>
              </li>
            </ul>
          </div>

          {/* Info column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-white/60">
              Info
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:hello@ahamednuaim.com"
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm"
                >
                  hello@ahamednuaim.com
                </a>
              </li>
              <li>
                <button
                  onClick={() => scrollTo('about')}
                  className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide"
                >
                  About Me
                </button>
              </li>
              <li>
                <span className="text-white/40 text-sm">Colombo, Sri Lanka</span>
              </li>
              <li>
                <span className="pixel-text text-white/40 text-[10px]">UTC+5:30</span>
              </li>
            </ul>
          </div>

          {/* Socials column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-6 text-white/60">
              Socials
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Twitter / X', href: '#' },
                { name: 'Instagram', href: '#' },
                { name: 'Dribbble', href: '#' },
                { name: 'GitHub', href: '#' },
                { name: 'LinkedIn', href: '#' },
              ].map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    className="text-white/80 hover:text-[#ffec46] transition-colors text-sm uppercase tracking-wide inline-flex items-center gap-2 group"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.name}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <path d="M7 17L17 7M17 7H7M17 7V17" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Big CTA */}
        <div className="relative">
          <a
            href="mailto:hello@ahamednuaim.com"
            className="block group"
          >
            <h2 className="text-[50px] md:text-[100px] lg:text-[140px] font-black leading-none tracking-tighter uppercase transition-colors group-hover:text-[#ffec46]">
              LET'S<br />TALK
            </h2>
          </a>
          <div className="absolute bottom-0 right-0 text-right">
            <a
              href="mailto:hello@ahamednuaim.com"
              className="text-white/60 hover:text-[#ffec46] transition-colors italic font-light text-sm md:text-base"
            >
              hello@ahamednuaim.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="pixel-text text-[10px] text-white/40">
            &copy; {new Date().getFullYear()} AHAMED NUAIM. ALL RIGHTS RESERVED.
          </span>
          <span className="pixel-text text-[10px] text-white/40">
            DESIGNED & BUILT WITH BRUTALISM
          </span>
        </div>
      </div>

      {/* Final white line at very bottom */}
      <div className="h-[3px] bg-white" />
    </footer>
  );
}
