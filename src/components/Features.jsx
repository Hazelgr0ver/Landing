import React from 'react';

const Features = () => {
  return (
    <section className="features">
      <div className="feature-item feature-time">
        <img src="/assets/clock-icon.webp" alt="Иконка времени" loading="lazy" />
        <span>Час в день на обучение</span>
      </div>
      <div className="feature-item feature-gift">
        <img src="/assets/gift-icon.webp" alt="Иконка подарка" loading="lazy" />
        <span>Получите подарок после курса</span>
      </div>
      <div className="feature-item feature-tasks">
        <img src="/assets/tasks-icon.webp" alt="Иконка заданий" loading="lazy" />
        <span>Выполняйте новые задания каждый день</span>
      </div>
    </section>
  );
};

export default Features;