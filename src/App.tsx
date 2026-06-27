import { useScrollReveal } from './hooks/useScrollReveal';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import FeaturedProjects from './sections/FeaturedProjects';
import Marquee from './sections/Marquee';
import ProjectShowcase from './sections/ProjectShowcase';
import AboutMe from './sections/AboutMe';
import Footer from './sections/Footer';

function App() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-white noise-overlay">
      {/* Fixed Navigation */}
      <Navigation />

      {/* Main content */}
      <main>
        {/* Hero Section */}
        <Hero />

        {/* Featured Projects - 2 column grid */}
        <FeaturedProjects />

        {/* Marquee divider */}
        <Marquee />

        {/* Full Project Showcase with filtering */}
        <ProjectShowcase />

        {/* Draggable About Me Window */}
        <AboutMe />

        {/* Footer */}
        <Footer />
      </main>

      {/* Global noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999] opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
        aria-hidden="true"
      />
    </div>
  );
}

export default App;
