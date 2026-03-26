import { useEffect } from 'react';
import { NeuralBackground } from './components/NeuralBackground';
import { HeroSection } from './components/HeroSection';
import { EvolutionComparison } from './components/EvolutionComparison';
import { ProjectGrid } from './components/ProjectGrid';
import { PerformanceMetrics } from './components/PerformanceMetrics';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { Navigation } from './components/Navigation';
import { FlowingLight } from './components/FlowingLight';

export default function App() {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* Scroll progress indicator */}
      <ScrollProgress />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Neural network background */}
      <NeuralBackground />
      
      {/* Flowing light effects */}
      <FlowingLight />
      
      {/* Main content */}
      <main className="relative z-10">
        <div id="home">
          <HeroSection />
        </div>
        <div id="evolution">
          <EvolutionComparison />
        </div>
        <div id="projects">
          <ProjectGrid />
        </div>
        <div id="metrics">
          <PerformanceMetrics />
        </div>
        <div id="contact">
          <ContactForm />
        </div>
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}