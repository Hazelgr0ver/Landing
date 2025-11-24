import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <img src="/vite.svg" alt="Логотип" loading="lazy" className="logo" /> {/* WebP + lazy */}
      <h1>Привлекающий заголовок с ключевым запросом (H1)</h1>
      <p>Подзаголовок с описанием</p>
      <button>Заказать</button>
    </section>
  );
};

export default Hero;