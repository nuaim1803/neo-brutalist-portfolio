import { useState, useRef, useCallback } from 'react';

export default function AboutMe() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const windowRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setHasMoved(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  }, [position]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStartRef.current.x;
    const newY = e.clientY - dragStartRef.current.y;
    setPosition({ x: newX, y: newY });
  }, [isDragging]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setHasMoved(true);
    const touch = e.touches[0];
    dragStartRef.current = {
      x: touch.clientX - position.x,
      y: touch.clientY - position.y,
    };
  }, [position]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    const touch = e.touches[0];
    const newX = touch.clientX - dragStartRef.current.x;
    const newY = touch.clientY - dragStartRef.current.y;
    setPosition({ x: newX, y: newY });
  }, [isDragging]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  const resetPosition = () => {
    setPosition({ x: 0, y: 0 });
    setHasMoved(false);
  };

  return (
    <section
      id="about"
      className="relative w-full bg-white py-16 md:py-24 border-y border-black overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Section header */}
      <div className="px-4 md:px-8 mb-8">
        <span className="pixel-text text-[#6d6d6d] block mb-2">&#9733; OPERATOR PROFILE</span>
        <div className="flex items-center justify-between">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
            ABOUT ME
          </h2>
          {hasMoved && (
            <button
              onClick={resetPosition}
              className="nb-btn text-xs"
            >
              RESET WINDOW
            </button>
          )}
        </div>
      </div>

      {/* Draggable Window Container */}
      <div className="relative px-4 md:px-8 min-h-[500px] md:min-h-[600px] bg-grid-lines">
        <div
          ref={windowRef}
          className="nb-window w-full max-w-md"
          style={{
            transform: `translate(${position.x}px, ${position.y}px)`,
            zIndex: isDragging ? 100 : 50,
          }}
          role="dialog"
          aria-label="About me draggable window"
        >
          {/* Title bar */}
          <div
            className="nb-window-titlebar"
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            role="button"
            tabIndex={0}
            aria-label="Drag window"
          >
            <span>ABOUT_ME.EXE</span>
            <div className="flex gap-2">
              <button className="w-3 h-3 bg-[#ffec46] border border-white/30" aria-label="Minimize" />
              <button className="w-3 h-3 bg-white border border-white/30" aria-label="Maximize" />
              <button className="w-3 h-3 bg-red-500 border border-white/30" aria-label="Close" />
            </div>
          </div>

          {/* Window content */}
          <div className="p-6">
            {/* Profile header */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-black">
              <div className="w-16 h-16 bg-[#ffec46] border-4 border-black flex items-center justify-center">
                <span className="text-2xl font-black">AN</span>
              </div>
              <div>
                <h3 className="text-xl font-black uppercase">Ahamed Nuaim</h3>
                <p className="pixel-text text-[#6d6d6d]">Creative Technologist</p>
              </div>
            </div>

            {/* Bio text */}
            <div className="space-y-4 mb-6">
              <p className="text-sm leading-relaxed">
                I am a creative frontend designer and developer specializing in building
                immersive digital experiences. My work sits at the intersection of
                brutalist design, interactive code, and experimental 3D.
              </p>
              <p className="text-sm leading-relaxed text-[#6d6d6d]">
                With 6+ years of experience crafting websites for brands, agencies, and
                startups, I believe in the power of raw, unpolished aesthetics paired with
                flawless technical execution.
              </p>
            </div>

            {/* Skills grid */}
            <div className="mb-6">
              <span className="pixel-text text-[10px] text-[#6d6d6d] block mb-3">CAPABILITIES</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'React / TypeScript',
                  'Three.js / WebGL',
                  'UI/UX Design',
                  'Motion Graphics',
                  'Creative Direction',
                  'Brand Identity',
                ].map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-2 border border-black text-xs font-bold uppercase bg-white hover:bg-[#ffec46] transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Status bar */}
            <div className="border-t border-black pt-4 flex items-center justify-between">
              <span className="pixel-text text-[10px] text-[#6d6d6d]">
                STATUS: AVAILABLE FOR WORK
              </span>
              <span className="pixel-text text-[10px] text-[#6d6d6d]">
                LOC: COLOMBO, LK
              </span>
            </div>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute top-8 right-8 w-32 h-32 border-4 border-black opacity-10 pointer-events-none" />
        <div className="absolute bottom-8 left-1/2 w-24 h-24 bg-[#ffec46] opacity-20 rotate-12 pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-16 h-16 border-4 border-[#00f0ff] opacity-20 rotate-45 pointer-events-none" />

        {/* Drag hint */}
        {!hasMoved && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pixel-text text-[10px] text-[#6d6d6d] animate-pulse">
            &#8592; DRAG THE WINDOW TITLE BAR &#8594;
          </div>
        )}
      </div>
    </section>
  );
}
