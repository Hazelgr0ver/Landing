import React from 'react';

const HowItWorks = () => {
  return (
    <section className="how-it-works">
      <h2>Как это работает (H2)</h2>
      <div className="steps">
        <div>
          <img src="/assets/step1.webp" alt="Шаг 1" loading="lazy" className="step-img" />
          <p>Шаг 1: Описание</p>
        </div>
        <div>
          <img src="/assets/step2.webp" alt="Шаг 2" loading="lazy" className="step-img" />
          <p>Шаг 2: Описание</p>
        </div>
        <div>
          <img src="/assets/step3.webp" alt="Шаг 3" loading="lazy" className="step-img" />
          <p>Шаг 3: Описание</p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;