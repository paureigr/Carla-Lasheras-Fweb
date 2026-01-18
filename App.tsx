import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="min-h-screen selection:bg-primary-100 selection:text-primary-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Resume />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;