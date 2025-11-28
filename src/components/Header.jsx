import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-logo">
        <div className="logo-placeholder">лого и название</div> {/* Серый div */}
      </div>
      <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
        <a href="#about">О нас</a>
        <a href="#how">Технология</a>
        <a href="#pricing">Тарифы</a>
        <a href="#partners">Партнеры</a>
      </nav>
      <div className="header-title">
        <img src="/assets/tg-icon-header.webp" alt="Иконка" loading="lazy" />
        <span>{'{название мини-аппа}'}</span>
      </div>
      <button className="header-cta">Попробовать</button>
      <div className="burger" onClick={toggleMenu}>
        &#9776;
      </div>
      <div className="header-line"></div> {/* Линия снизу */}
    </header>
  );
};

export default Header;