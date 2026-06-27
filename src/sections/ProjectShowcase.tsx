import { useState } from 'react';

interface ProjectItem {
  id: number;
  title: string;
  category: 'Code' | 'Design' | '3D';
  description: string;
  image: string;
  year: string;
}

const allProjects: ProjectItem[] = [
  {
    id: 1,
    title: 'Golden Hour',
    category: 'Design',
    description: 'Where architecture meets the sky',
    image: '/showcase-architecture.jpg',
    year: '2024',
  },
  {
    id: 2,
    title: 'Neon Valley',
    category: 'Code',
    description: 'Interactive WebGL landscape experience',
    image: '/featured-crt.jpg',
    year: '2024',
  },
  {
    id: 3,
    title: 'Metro Grid',
    category: '3D',
    description: 'Isometric city visualization toolkit',
    image: '/featured-isometric.jpg',
    year: '2023',
  },
  {
    id: 4,
    title: 'Pixel Zine',
    category: 'Design',
    description: 'Digital publication with retro aesthetics',
    image: '/hero-collage.jpg',
    year: '2023',
  },
  {
    id: 5,
    title: 'Kinetic Type',
    category: 'Code',
    description: 'Generative typography engine',
    image: '/featured-crt.jpg',
    year: '2024',
  },
  {
    id: 6,
    title: 'Concrete Dreams',
    category: '3D',
    description: 'Brutalist architecture render series',
    image: '/showcase-architecture.jpg',
    year: '2023',
  },
];

const filters = ['All', 'Code', 'Design', '3D'] as const;

export default function ProjectShowcase() {
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="w-full bg-[#f2f2f2] py-16 md:py-24">
      {/* Section header */}
      <div className="px-4 md:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="pixel-text text-[#6d6d6d] block mb-2">&#9733; PORTFOLIO ARCHIVE</span>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">
              ALL<br />PROJECTS
            </h2>
          </div>

          {/* Filter chips */}
          <div className="flex flex-wrap gap-3" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`nb-chip ${activeFilter === filter ? 'active' : ''}`}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <div className="px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="nb-card group cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3] border-b border-black">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-100 group-hover:grayscale group-hover:contrast-125"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 bg-[#ffec46] border border-black px-2 py-0.5">
                  <span className="pixel-text text-[10px]">{project.category}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight group-hover:text-[#ffec46] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#6d6d6d] mt-1">{project.description}</p>
                  </div>
                  <span className="pixel-text text-[#6d6d6d] shrink-0">{project.year}</span>
                </div>

                {/* Action */}
                <div className="mt-4 pt-4 border-t border-black/10 flex items-center justify-between">
                  <span className="pixel-text text-[10px] text-[#6d6d6d]">VIEW PROJECT &#8594;</span>
                  <div className="w-4 h-4 bg-[#ffec46] border border-black group-hover:rotate-45 transition-transform duration-100" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom stats */}
      <div className="px-4 md:px-8 mt-12 pt-8 border-t border-black">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <span className="pixel-text text-[#6d6d6d]">
            SHOWING {filteredProjects.length} OF {allProjects.length} PROJECTS
          </span>
          <div className="flex gap-6">
            {(['Code', 'Design', '3D'] as const).map((cat) => (
              <span key={cat} className="pixel-text text-[#6d6d6d]">
                {cat.toUpperCase()}: {allProjects.filter((p) => p.category === cat).length}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
