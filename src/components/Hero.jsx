import React from 'react';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                
                {/* 🔥 НОВЫЙ КОНТЕЙНЕР ДЛЯ ПОТОКОВОГО ДИЗАЙНА 
                  Он будет управлять вертикальными отступами и центрированием.
                */}
                <div className="hero-flow-container">
                    
                    {/* 1. Заголовок 1 (САМЫЙ ВЕРХНИЙ ЭЛЕМЕНТ) */}
                    <div className="hero-title-main">Прокачай свои навыки</div>
                    
                    {/* 2. ГРУППА ОВАЛОВ */}
                    <div className="hero-deco-group">
                        {/* Декоративная рамка 1 (Серая, полая) */}
                        <div className="hero-deco-1"></div> 
                        
                        {/* Декоративная рамка 2 (Зеленая, ЗАЛИВКА) */}
                        <div className="hero-deco-2">
                            {/* Текст теперь внутри овала */}
                            <div className="hero-title-secondary">и будь на высоте</div> 
                        </div>
                    </div>
                    
                    {/* 3. Описание (САМЫЙ НИЖНИЙ ЭЛЕМЕНТ) */}
                    <div className="hero-description-container">
                        <div className="hero-description-line-1">ИИ изучит ваш стиль, вокальные данные и даст рекомендации</div>
                        <div className="hero-description-line-2">и упражнения для улучшения качества звука</div>
                    </div>
                    
                </div>
            </div>
        </section>
    );
};

export default Hero;