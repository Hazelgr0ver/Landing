import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                
                {/* Декоративные блоки (Рамки) - АБСОЛЮТНОЕ ПОЗИЦИОНИРОВАНИЕ */}
                {/* 1. Серая рамка */}
                <div className="hero-deco-1"></div> 
                {/* 2. Зеленая рамка */}
                <div className="hero-deco-2"></div> 

                {/* Основной контент (Текст) - Flexbox/Центрирование */}
                
                {/* Блок текста 1 */}
                <div className="hero-title-main">
                    Прокачай свои навыки
                </div>
                
                {/* Блок текста 2 */}
                <div className="hero-title-secondary">
                    и будь на высоте
                </div>
                
                {/* Блок описания */}
                <div className="hero-description">
                    <p>ИИ изучит ваш стиль, вокальные данные и даст рекомендации</p>
                    <p>и упражнения для улучшения качества звука</p>
                </div>
            </div>
        </section>
    );
};

export default Hero;