import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EquipmentSection from './components/EquipmentSection';
import LaborSection from './components/LaborSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import SocialSidebar from './components/SocialSidebar';

function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      <SocialSidebar />
      
      <main className="flex-grow">
        <Hero />
        <EquipmentSection />
        <LaborSection />
        <AboutSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;