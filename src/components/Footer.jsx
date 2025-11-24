import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <p>Контакты: email@example.com | +7 (123) 456-78-90</p>
      <div className="social">
        <a href="https://vk.com">VK</a>
        <a href="https://instagram.com">Instagram</a>
        <a href="https://telegram.org">Telegram</a>
      </div>
      <a href="/privacy">Политика конфиденциальности</a>
      <img src="/assets/logo-fsi.webp" alt="Логотип ФСИ" loading="lazy" />
    </footer>
    // данные потом нужно поменять
  );
};

export default Footer;