import React from 'react';

const Footer = () => {
  return (
    <footer className="footer-section">
      {/* Логотип и название (Серый блок) */}
      <div className="footer__logo-block">
        <span className="footer__logo-text">лого и название</span>
      </div>

      {/* Группа соцсетей */}
      <div className="footer__socials">
        {/* Иконка 1 */}
        <a href="#" className="social-item social-item--1">
          <img src="/assets/contact-icon-2-footer.webp" alt="Social 1" />
        </a>
        {/* Иконка 2 */}
        <a href="#" className="social-item social-item--2">
          <img src="/assets/contact-icon-1-footer.webp" alt="Social 2" />
        </a>
        {/* Иконка 3 */}
        <a href="#" className="social-item social-item--3">
          <img src="/assets/contact-icon-3-footer.webp" alt="Social 3" />
        </a>
      </div>

      {/* Текст политики конфиденциальности */}
      <div className="footer__policy">
        Политика конфиденциальности и обработка персональных данных
      </div>

      {/* Изображение справа (Партнеры/Оплата) */}
      <img 
        className="footer__right-img" 
        src="/assets/Footer-Fond.webp" 
        alt="Partners" 
      />
    </footer>
  );
};

export default Footer;