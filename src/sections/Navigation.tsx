import { useState, useEffect } from 'react';

export default function Navigation() {
  const [time, setTime] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'P.M.' : 'A.M.';
      const h = hours % 12 || 12;
      setTime(`${h}:${minutes} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-100 ${
        scrolled ? 'bg-white/90 backdrop-blur-md border-b border-black' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="w-full px-4 md:px-6">
        <div className="grid grid-cols-3 items-center h-12 md:h-14">
          {/* Left: Pixel label */}
          <div className="pixel-text text-[10px] text-[#6d6d6d] hidden md:block">
            [ SYSTEM32 // NEO-DIGITAL ]
          </div>
          <div className="pixel-text text-[10px] text-[#6d6d6d] md:hidden">
            [ S32 ]
          </div>

          {/* Center: Logo */}
          <button
            onClick={() => scrollTo('hero')}
            className="font-black text-lg md:text-xl tracking-tighter text-center hover:text-[#ffec46] transition-colors"
            aria-label="Back to top"
          >
            AN.
          </button>

          {/* Right: Time */}
          <div className="pixel-text text-[10px] text-[#6d6d6d] text-right">
            <span className="hidden md:inline">{time}</span>
            <span className="md:hidden">{time.replace(' ', '\n')}</span>
          </div>
        </div>
      </div>

      {/* Scroll progress bar */}
      <div
        className="h-[2px] bg-[#ffec46] transition-all duration-100"
        style={{
          width: scrolled
            ? `${(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100}%`
            : '0%',
        }}
      />
    </nav>
  );
}
