import React, { useState } from 'react';

const Header = () => {
  // 1. Состояние для отслеживания, открыто ли меню
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 2. Функция переключения состояния
  const toggleMenu = () => {
    setIsMenuOpen(prevIsMenuOpen => !prevIsMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-placeholder">лого и название</div>
      </div>
     
      {/* 3. Условное применение класса 'open' к навигации */}
      <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="#about">О нас</a>
        <a href="#how">Технология</a>
        <a href="#pricing">Тарифы</a>
        <a href="#partners">Партнеры</a>
        {/* Добавляем мобильную версию CTA в конец nav */}
        <button className="mobile-cta">Попробовать</button>
      </nav>
     
      <div className="header-title">
        <img src="/assets/tg-icon-header.webp" alt="Иконка" loading="lazy" />
        <span>{'{название мини-аппа}'}</span>
      </div>
      <button className="header-cta">Попробовать</button>
     
      {/* 4. Привязка обработчика клика к бургеру */}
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