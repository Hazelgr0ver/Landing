import React from 'react';

const Pricing = () => {
  return (
    <section className="pricing">
      <h2>Тарифы (H2)</h2>
      <div className="plans">
        <div className="plan">
          <h3>Базовый (H3)</h3>
          <p>Цена: 1000 руб.</p>
          <button>Выбрать</button>
        </div>
        <div className="plan">
          <h3>Стандарт (H3)</h3>
          <p>Цена: 2000 руб.</p>
          <button>Выбрать</button>
        </div>
        <div className="plan">
          <h3>Премиум (H3)</h3>
          <p>Цена: 3000 руб.</p>
          <button>Выбрать</button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;