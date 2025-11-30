import React from 'react';

const HowItWorks = () => {
  return (
    // Используем класс, который будем стилизовать в CSS
    <section id="how-it-works-complex" className="how-it-works-complex">
      {/* Темный фон */}
      <div className="hw-complex__bg" />
      
      {/* Левый блок: Мини-апп превью */}
      <div className="hw-complex__app-preview">
        <div className="app-preview__title">Мини-апп</div>
      </div>
      
      {/* Правый блок: Контент и шаги */}
      <div className="hw-complex__content">
        <h2 className="hw-complex__title">Как Это работает?</h2>
        
        <ul className="hw-complex__steps">
          {/* Шаг 1 */}
          <li className="hw-complex-step">
            <div className="hw-complex-step__number-container">
              <span className="hw-complex-step__number">1</span>
            </div>
            <p className="hw-complex-step__text">Этап 1:</p>
          </li>
          
          {/* Шаг 2 */}
          <li className="hw-complex-step">
            <div className="hw-complex-step__number-container">
              <span className="hw-complex-step__number">2</span>
            </div>
            <p className="hw-complex-step__text">Этап 2: </p>
          </li>
          
          {/* Шаг 3 */}
          <li className="hw-complex-step">
            <div className="hw-complex-step__number-container">
              <span className="hw-complex-step__number">3</span>
            </div>
            <p className="hw-complex-step__text">Этап 3: </p>
          </li>
        </ul>
        
        {/* Кнопка "Попробовать" */}
        <button className="hw-complex__button">
          Попробовать
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;