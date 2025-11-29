import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
        
                {/* Декоративная рамка 1 (Серая, полая) */}
                <div className="hero-deco-1"></div> 
                
                {/* Декоративная рамка 2 (Зеленая, ЗАЛИВКА) */}
                <div className="hero-deco-2">
                    {/* 🔥 Текст теперь внутри овала */}
                    <div className="hero-title-secondary">и будь на высоте</div> 
                </div>
                
                {/* Заголовок 1 (СВЕРХУ) */}
                <div className="hero-title-main">Прокачай свои навыки</div>
                
                {/* Описание (СНИЗУ) */}
                <div className="hero-description-container">
                    <div className="hero-description-line-1">ИИ изучит ваш стиль, вокальные данные и даст рекомендации</div>
                    <div className="hero-description-line-2">и упражнения для улучшения качества звука</div>
                </div>
            </div>
        </section>
    );
};

export default Hero;