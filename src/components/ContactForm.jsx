import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' }); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert('Кнопка нажата (демо)');
  };

  return (
    <section id="contact-section" className="contact-section">
      {/* Темный фон */}
      <div className="cf__bg" />

      {/* Левый блок */}
      <div className="cf__left">
        <div className="cf__slogan-line cf__slogan-line--1">Перестань стесняться</div>
        <div className="cf__slogan-line cf__slogan-line--2">и развивай свое творчество с</div>
        
        {/* Голубой овал с названием компании */}
        <div className="cf__company-oval">
          <span>Название Компании</span>
        </div>
        
        {/* Блок контактов */}
        <div className="cf__contact-info-block">
          <p className="cf__contact-info-title">По вопросам свяжитесь с нами:</p>
          <img className="cf__contact-icon cf__icon-1" src="/assets/contact-icon-1.webp" alt="Phone" />
          <img className="cf__contact-icon cf__icon-2" src="/assets/contact-icon-2.webp" alt="Mail" />
          <img className="cf__contact-icon cf__icon-3" src="/assets/contact-icon-3.webp" alt="Telegram" />
        </div>
      </div>

      {/* Правый блок - Форма */}
      <div className="cf__right">
        <form className="cf__form" onSubmit={handleSubmit}>
          <div className="cf__input-container cf__input-container--name">
            <input type="text" name="name" placeholder="Ваше имя" value={formData.name} onChange={handleChange} className="cf__input-field" required />
          </div>
          <div className="cf__input-container cf__input-container--phone">
            <input type="tel" name="phone" placeholder="Ваш номер телефона" value={formData.phone} onChange={handleChange} className="cf__input-field" />
          </div>
          <div className="cf__input-container cf__input-container--email">
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="cf__input-field" required />
          </div>
          <div className="cf__consent-container">
            <div className="cf__checkbox"></div>
            <div className="cf__consent-text">
              Я согласен/на с <a href="#" className="cf__consent-link">политикой конфиденциальности</a> и правилами обработки персональных данных
            </div>
          </div>
          <button type="submit" className="cf__submit-button">Начать сейчас</button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;