import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import InteractiveDemo from './components/InteractiveDemo';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import WebApp from './components/WebApp';

function App() {
  const [showWebApp, setShowWebApp] = useState(false);

  return (
    <>
      {showWebApp ? (
        <WebApp onClose={() => setShowWebApp(false)} />
      ) : (
        <div className="min-h-screen bg-white">
          <Header onStartClick={() => setShowWebApp(true)} />
          <Hero onStartClick={() => setShowWebApp(true)} />
          <Features />
          <InteractiveDemo />
          <Testimonials />
          <Pricing />
          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
