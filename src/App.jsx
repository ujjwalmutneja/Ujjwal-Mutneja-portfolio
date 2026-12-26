import { useState } from 'react';
import Navbar from './components/Navbar';
import MobileDrawer from './components/MobileDrawer';
import Hero from './components/Hero';
import TechUniverse from './components/TechUniverse';
import About from './components/About';
import Projects from './components/Projects';
import UrbanInkStudios from './components/UrbanInkStudios';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeProjectKey, setActiveProjectKey] = useState(null);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar onOpenMenu={() => setDrawerOpen(true)} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <main className="flex-1 pt-16">
        <Hero />
        <TechUniverse />
        <About />
        <Projects onOpenCaseStudy={(key) => setActiveProjectKey(key)} />
        <UrbanInkStudios />
        <ExperienceTimeline />
        <Contact />
      </main>

      <Footer />
      <CaseStudyModal projectKey={activeProjectKey} onClose={() => setActiveProjectKey(null)} />
    </div>
  );
}
