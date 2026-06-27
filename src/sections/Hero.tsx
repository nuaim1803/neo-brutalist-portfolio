import { useEffect, useRef, useState } from 'react';

interface Sticker {
  id: number;
  type: 'star' | 'circle' | 'rect' | 'triangle' | 'cross';
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
  floatDelay: number;
  floatDuration: number;
}

const STICKER_COLORS = ['#ffec46', '#000000', '#00f0ff', '#39ff14', '#ff0044'];

function generateStickers(count: number): Sticker[] {
  const types: Sticker['type'][] = ['star', 'circle', 'rect', 'triangle', 'cross'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    type: types[i % types.length],
    x: 10 + Math.random() * 70,
    y: 10 + Math.random() * 70,
    size: 20 + Math.random() * 50,
    rotation: Math.random() * 360,
    color: STICKER_COLORS[i % STICKER_COLORS.length],
    floatDelay: Math.random() * 3,
    floatDuration: 2.5 + Math.random() * 2,
  }));
}

function StickerSVG({ sticker, mousePos }: { sticker: Sticker; mousePos: { x: number; y: number } }) {
  const { type, x, y, size, rotation, color, floatDelay, floatDuration } = sticker;

  const centerX = x;
  const centerY = y;
  const offsetX = ((mousePos.x - centerX) / 100) * -8;
  const offsetY = ((mousePos.y - centerY) / 100) * -8;

  const style: React.CSSProperties = {
    position: 'absolute',
    left: `${x}%`,
    top: `${y}%`,
    width: size,
    height: size,
    transform: `translate(-50%, -50%) translate(${offsetX}px, ${offsetY}px) rotate(${rotation}deg)`,
    cursor: 'grab',
    animationDelay: `${floatDelay}s`,
    animationDuration: `${floatDuration}s`,
    zIndex: 10 + (sticker.id % 5),
  };

  const cssVars = { '--rotation': `${rotation}deg`, '--delay': `${floatDelay}s` } as React.CSSProperties;

  const renderShape = () => {
    switch (type) {
      case 'star':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full sticker-float" style={cssVars}>
            <polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" fill={color} stroke="#000" strokeWidth="3" />
          </svg>
        );
      case 'circle':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full sticker-float" style={cssVars}>
            <circle cx="50" cy="50" r="45" fill={color} stroke="#000" strokeWidth="3" />
            <circle cx="50" cy="50" r="25" fill="none" stroke="#000" strokeWidth="2" />
          </svg>
        );
      case 'rect':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full sticker-float" style={cssVars}>
            <rect x="10" y="10" width="80" height="80" fill={color} stroke="#000" strokeWidth="3" />
            <rect x="25" y="25" width="50" height="50" fill="none" stroke="#000" strokeWidth="2" />
          </svg>
        );
      case 'triangle':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full sticker-float" style={cssVars}>
            <polygon points="50,10 90,90 10,90" fill={color} stroke="#000" strokeWidth="3" />
            <polygon points="50,35 70,75 30,75" fill="none" stroke="#000" strokeWidth="2" />
          </svg>
        );
      case 'cross':
        return (
          <svg viewBox="0 0 100 100" className="w-full h-full sticker-float" style={cssVars}>
            <rect x="35" y="10" width="30" height="80" fill={color} stroke="#000" strokeWidth="3" />
            <rect x="10" y="35" width="80" height="30" fill={color} stroke="#000" strokeWidth="3" />
          </svg>
        );
    }
  };

  return (
    <div style={style} className="select-none">
      {renderShape()}
    </div>
  );
}

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const stickersRef = useRef<Sticker[]>(generateStickers(12));
  const [stickers, setStickers] = useState<Sticker[]>([]);

  useEffect(() => {
    setStickers(stickersRef.current);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-white noise-overlay"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-lines opacity-30" />

      {/* Interactive sticker canvas */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {stickers.map((sticker) => (
          <StickerSVG key={sticker.id} sticker={sticker} mousePos={mousePos} />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-20 min-h-screen flex flex-col justify-center px-4 md:px-8 lg:px-12 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center max-w-[1440px] mx-auto w-full">
          {/* Left: Typography */}
          <div className="order-2 lg:order-1">
            <div className="reveal mb-4">
              <span className="pixel-text text-[#6d6d6d] tracking-widest">&#9733; SYSTEM32</span>
            </div>

            <h1 className="reveal text-[60px] md:text-[100px] lg:text-[140px] font-black leading-none tracking-tighter uppercase mb-6"
                style={{ transitionDelay: '0.05s' }}>
              AHAMED<br />
              <span className="text-[#ffec46]" style={{ WebkitTextStroke: '3px #000' }}>NUAIM</span>
            </h1>

            <p className="reveal text-base md:text-lg max-w-md leading-snug text-[#6d6d6d] mb-8"
               style={{ transitionDelay: '0.1s' }}>
              A creative frontend designer crafting digital experiences that blend bold aesthetics with flawless functionality
            </p>

            <div className="reveal flex flex-wrap gap-4" style={{ transitionDelay: '0.15s' }}>
              <a href="#projects" className="nb-btn">
                VIEW PROJECTS
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
              <a href="#about" className="nb-btn" style={{ backgroundColor: '#fff', border: '4px solid #000' }}>
                ABOUT ME
              </a>
            </div>

            {/* Stats row */}
            <div className="reveal mt-12 flex gap-8" style={{ transitionDelay: '0.2s' }}>
              <div>
                <div className="text-3xl md:text-4xl font-black">50+</div>
                <div className="pixel-text text-[#6d6d6d] mt-1">PROJECTS</div>
              </div>
              <div className="w-px bg-black" />
              <div>
                <div className="text-3xl md:text-4xl font-black">6Y</div>
                <div className="pixel-text text-[#6d6d6d] mt-1">EXPERIENCE</div>
              </div>
              <div className="w-px bg-black" />
              <div>
                <div className="text-3xl md:text-4xl font-black">30+</div>
                <div className="pixel-text text-[#6d6d6d] mt-1">CLIENTS</div>
              </div>
            </div>
          </div>

          {/* Right: Hero image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end reveal" style={{ transitionDelay: '0.1s' }}>
            <div className="relative">
              <div className="nb-card overflow-hidden max-w-md lg:max-w-lg">
                <img
                  src="/hero-collage.jpg"
                  alt="Surrealist editorial collage art"
                  className="w-full h-auto object-contain"
                  loading="eager"
                />
              </div>
              {/* Decorative corner bracket */}
              <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-black" />
              <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-black" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black" />
    </section>
  );
}
