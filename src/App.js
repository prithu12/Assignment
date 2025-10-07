import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatYouGet from './components/WhatYouGet';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800, // values from 0 to 3000, with step 50ms
      once: true, // whether animation should happen only once - while scrolling down
    });
  }, []);

  return (
    <div className="min-h-screen text-gray-800">
      <Header />
      <Hero />
      <WhatYouGet />
    </div>
  );
}

export default App;
