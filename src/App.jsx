import React from 'react';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Pricing from './components/Pricing.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';

function App() {
  return (
    <div className="App">
      <title>Ваш Landing Page - Ключевой запрос</title> {/* SEO title */}
      <meta name="description" content="Описание сайта с ключевыми словами для SEO." />
      <meta name="keywords" content="ключ1, ключ2, ключ3" />
      <Hero />
      <About />
      <HowItWorks />
      <Pricing />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;