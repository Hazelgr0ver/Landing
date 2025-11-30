import React from 'react';

const Pricing = () => {
  return (
    <section id="pricing" className="pricing">
      <h2>Тарифы</h2>
      <div className="plans">
        <div className="plan left-plan">
          <h3>Стандарт</h3>
          <ul>
            <li>ТО</li>
            <li>ЧТО</li>
            <li>ДОСТУПНО</li>
          </ul>
          <p>Бесплатно</p>
          <button className="plan-button left-button">Попробовать</button>
        </div>
        <div className="plan right-plan">
          <h3>Премиум</h3>
          <ul>
            <li>ТО</li>
            <li>ЧТО</li>
            <li>ДОСТУПНО</li>
          </ul>
          <p>2000 P/МЕС</p>
          <button className="plan-button right-button">Попробовать</button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;