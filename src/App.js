import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatYouGet from './components/WhatYouGet';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 800, 
      once: true, 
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
