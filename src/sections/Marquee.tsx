export default function Marquee() {
  const text = 'THE VIBES ';
  const separator = <span className="text-[#ffec46] mx-4">&#9733;</span>;

  return (
    <section className="w-full bg-white border-y border-black py-6 md:py-8 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Double the content for seamless loop */}
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} className="flex items-center">
            <span className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase">
              {text}
            </span>
            {separator}
          </span>
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={`dup-${i}`} className="flex items-center">
            <span className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase">
              {text}
            </span>
            {separator}
          </span>
        ))}
      </div>
    </section>
  );
}
