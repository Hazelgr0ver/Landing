import React from 'react';

const Advantages = () => {
  return (
    <section className="advantages">
      <h2>[Преимущества]</h2>
      <div className="advantage-items">
        <div className="advantage-item">
          <div className="advantage-icon"></div>
          <p>Преимущество</p>
        </div>
        <div className="advantage-item">
          <div className="advantage-icon"></div>
          <p>Преимущество</p>
        </div>
        <div className="advantage-item">
          <div className="advantage-icon"></div>
          <p>Преимущества</p>
        </div>
        <div className="advantage-item">
          <div className="advantage-icon"></div>
          <p>Преимущества</p>
        </div>
      </div>
      <img src="/assets/real-banner.webp" alt="Баннер преимуществ которого пока нет" loading="lazy" className="advantage-img" /> {/* Замена placeholder на реальный путь */}
      <button className="advantage-cta">Купить в рассрочку(кнопка которая возможно пригодится)</button>
    </section>
  );
};

export default Advantages;