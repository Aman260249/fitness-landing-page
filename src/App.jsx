// src/App.jsx
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AboutCoach from './components/AboutCoach';
import Services from './components/Services';
import Gallery from './components/Gallery';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-darkBg text-white min-h-screen font-sans selection:bg-neonLime selection:text-black">
      <Navbar />
      <Hero />
      <Features />
      <AboutCoach />
      <Services />
      <Gallery />
      <ContactCTA />
      <Footer />
    </div>
  );
}

export default App;