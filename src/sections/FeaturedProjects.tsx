import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  year: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'AURORA GROOVE',
    category: 'Code',
    image: '/featured-crt.jpg',
    year: '2024',
  },
  {
    id: 2,
    title: 'CITY CHRONICLES',
    category: '3D',
    image: '/featured-isometric.jpg',
    year: '2024',
  },
];

export default function FeaturedProjects() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="featured" className="relative w-full bg-white border-b border-black">
      {/* Section label */}
      <div className="border-b border-black px-4 md:px-8 py-4 flex justify-between items-center">
        <span className="pixel-text text-[#6d6d6d]">FEATURED WORKS // 001</span>
        <span className="pixel-text text-[#6d6d6d]">&#9733; SELECTED</span>
      </div>

      {/* 2-column grid */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`relative group cursor-pointer ${
              index === 0 ? 'md:border-r' : ''
            } border-b md:border-b-0 border-black`}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Image container */}
            <div className="relative overflow-hidden aspect-video">
              <img
                src={project.image}
                alt={project.title}
                className={`w-full h-full object-cover transition-all duration-100 ${
                  hoveredId === project.id
                    ? 'grayscale contrast-125 scale-[1.02]'
                    : 'grayscale-0 contrast-100 scale-100'
                }`}
                loading="lazy"
              />
              {/* Overlay on hover */}
              <div
                className={`absolute inset-0 bg-[#ffec46]/20 transition-opacity duration-100 ${
                  hoveredId === project.id ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>

            {/* Card footer with title */}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
              <div
                className={`inline-block transition-transform duration-100 ${
                  hoveredId === project.id ? 'hover-glitch' : ''
                }`}
              >
                <span className="bg-[#ffec46] px-3 py-1 text-lg md:text-xl font-black uppercase tracking-tight border border-black inline-block">
                  {project.title}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <span className="pixel-text text-white bg-black px-2 py-0.5">{project.category}</span>
                <span className="pixel-text text-white/80">{project.year}</span>
              </div>
            </div>

            {/* Corner indicator */}
            <div
              className={`absolute top-4 right-4 w-6 h-6 border-2 border-black bg-[#ffec46] transition-all duration-100 ${
                hoveredId === project.id ? 'scale-125 rotate-12' : 'scale-100 rotate-0'
              }`}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
