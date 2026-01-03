import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SolarEnergy from './components/SolarEnergy';
import WindEnergy from './components/WindEnergy';
import BiomassEnergy from './components/BiomassEnergy';
import Comparison from './components/Comparison';
import GlobalStats from './components/GlobalStats';
import Conclusion from './components/Conclusion';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={scrollToSection} activeSection={activeSection} />
      <main>
        <div id="home">
          <Hero onLearnMore={() => scrollToSection('solar')} />
        </div>
        <div id="solar">
          <SolarEnergy />
        </div>
        <div id="wind">
          <WindEnergy />
        </div>
        <div id="biomass">
          <BiomassEnergy />
        </div>
        <div id="comparison">
          <Comparison />
        </div>
        <div id="global">
          <GlobalStats />
        </div>
        <div id="conclusion">
          <Conclusion />
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
