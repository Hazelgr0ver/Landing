import React, { useState } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(prevIsMenuOpen => !prevIsMenuOpen);
    };

    // ❗️ НОВАЯ ФУНКЦИЯ ДЛЯ ОБРАБОТКИ СКРОЛЛА
    const handleScroll = (event, targetId) => {
        // 1. Предотвращаем стандартное действие ссылки (которое может быть перехвачено React Router)
        event.preventDefault(); 
        
        // 2. Находим целевой элемент по ID (например, 'advantages')
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            // 3. Используем scrollIntoView для плавной прокрутки
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start' // Прокрутка к началу элемента
            });
            
            // Закрываем меню на мобильных устройствах после клика
            setIsMenuOpen(false); 
        }
    };

    return (
        <header className="header">
            <div className="header-logo">
                <div className="logo-placeholder">лого и название</div>
            </div>
            
            <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
                {/* ❗️ ПРИВЯЗЫВАЕМ ОБРАБОТЧИК КЛИКА И ПЕРЕДАЕМ ID */}
                <a href="#advantages" onClick={(e) => handleScroll(e, 'advantages')}>О нас</a>
                <a href="#how-it-works-complex" onClick={(e) => handleScroll(e, 'how-it-works-complex')}>Технология</a>
                <a href="#pricing" onClick={(e) => handleScroll(e, 'pricing')}>Тарифы</a>
                <a href="#contact-section" onClick={(e) => handleScroll(e, 'contact-section')}>Контакты</a>
                
                <button className="mobile-cta">Попробовать</button>
            </nav>
            
            <div className="header-title">
                <img src="/assets/tg-icon-header.webp" alt="Иконка" loading="lazy" />
                <span>{'{название мини-аппа}'}</span>
            </div>
            <button className="header-cta">Попробовать</button>
            
            <div
                className="burger-container"
                onClick={toggleMenu}
            >
                <div className="burger-icon">☰</div>
            </div>
            
            <div className="header-line"></div>
        </header>
    );
};

export default Header;