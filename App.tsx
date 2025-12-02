import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BoatList from './components/BoatList';
import RouteSection from './components/RouteSection';
import AboutSection from './components/AboutSection';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="bg-white min-h-screen font-sans text-slate-900 selection:bg-sky-200 selection:text-sky-900">
      <Navbar />
      <Hero />
      <main>
        <BoatList />
        <RouteSection />
        <AboutSection />
        <Testimonials />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;